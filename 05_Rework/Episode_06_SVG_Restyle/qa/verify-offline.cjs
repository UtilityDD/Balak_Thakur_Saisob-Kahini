const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

const out = path.resolve(process.env.EP06_STILL_DIR || "qa/frames");
const bundle = path.resolve(process.env.EP06_BUNDLE_DIR || "qa/bundle");
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const names = {
  intro: 120, source: 390, lane: 730, brothers: 895, hide: 1770, forgiveness: 2195,
  marbles: 3940, ball: 4590, dheki: 5480, branches: 5810, treasurer: 6950, shirt: 7380,
  friend: 8470, lesson: 8750, outro: 10415, jar: 10550, glimpse: 10800,
};

mkdirSync(out, { recursive: true });
const index = readFileSync(path.join(bundle, "index.html"), "utf8");
for (const name of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(names)) {
  const frame = names[name] ?? (/^f\d+$/.test(name) ? Number(name.slice(1)) : undefined);
  if (frame === undefined) throw new Error("Unknown frame label: " + name);
  const page = path.join(bundle, "frame-" + name + ".html");
  const start = `<style>body { overflow:hidden } #video-container { transform:scale(0.5);transform-origin:top left; }</style>
    <script>Object.assign(window, {
      process: {env: {NODE_ENV: "production"}}, remotion_initialFrame: ${frame}, remotion_inputProps: "{}", remotion_isMainTab: true,
      remotion_puppeteerTimeout: 30000, remotion_audioEnabled: false, remotion_videoEnabled: true,
      remotion_logLevel: "warn", remotion_attempt: 1,
    });</script>`;
  const mode = `<script>
    window.remotion_setBundleMode({
      type: "composition", compositionName: "Episode06SVGRestyle",
      serializedResolvedPropsWithSchema: "{}", compositionDurationInFrames: 10894,
      compositionWidth: 1920, compositionHeight: 1080, compositionFps: 24, compositionDefaultSampleRate: 48000,
    });
  </script>`;
  writeFileSync(page, index.replace('<script src="./bundle.js"></script>', start + '<script src="./bundle.js"></script>' + mode));
  const result = spawnSync(chrome, [
    "--headless", "--user-data-dir=" + path.join(bundle, "chrome-profile-" + name), "--no-first-run", "--allow-file-access-from-files", "--disable-gpu", "--no-sandbox",
    "--hide-scrollbars", "--run-all-compositor-stages-before-draw", "--virtual-time-budget=3000", "--window-size=960,540",
    "--enable-logging=stderr",
    "--screenshot=" + path.join(out, name + ".png"), pathToFileURL(page).href,
  ], {encoding: "utf8", timeout: 35000});
  const interesting = (result.stderr ?? "").split("\n").filter(line => line.includes("CONSOLE") || line.includes("bytes written"));
  console.log(name, frame, result.status, interesting.slice(0, 12).join("\n"));
  if (result.status !== 0) throw result.error ?? new Error(result.stderr);
}




