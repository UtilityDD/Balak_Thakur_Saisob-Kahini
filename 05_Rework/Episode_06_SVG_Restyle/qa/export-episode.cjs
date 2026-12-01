const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { spawn, spawnSync } = require("node:child_process");
const { once } = require("node:events");

const composition = "Episode06SVGRestyle";
const total = 10894;
const fps = 24;
const width = 1920;
const height = 1080;
const root = path.resolve(__dirname, "..");
const dhekiPolish = process.argv[2] === "dheki-polish";
const outroV2 = process.argv[2] === "outro-v2";
const handoffPolish = process.argv[2] === "natural-handoff";
const naturalPolish = handoffPolish || process.argv[2] === "natural-polish";
const bundle = path.join(__dirname, outroV2 ? "outro-v2-bundle" : handoffPolish ? "handoff-bundle" : naturalPolish ? "natural-bundle" : dhekiPolish ? "dheki-bundle" : "bundle");
const chrome = process.env.EP06_CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const baseline = path.join(__dirname, "full-render");
const naturalBaseline = path.join(__dirname, "natural-render");
const out = outroV2 ? path.join(__dirname, "outro-v2-render") : handoffPolish ? path.join(__dirname, "handoff-render") : naturalPolish ? naturalBaseline : dhekiPolish ? path.join(__dirname, "dheki-render") : baseline;
const manifest = path.join(out, "segments.txt");
const workers = Number(process.env.EP06_WORKERS || 4);
const codec = process.env.EP06_CODEC || "h264_nvenc";
const sample = process.argv[2] === "sample";
const chunkSize = sample ? 48 : 144;
const start = sample ? Number(process.argv[3] || 850) : 0;
const end = sample ? start + chunkSize * workers : total;
const log = (message) => console.log(new Date().toISOString(), message);

function launchBrowser(id) {
  const profile = path.join(out, "chrome-" + id);
  const args = [
    "--headless", "--remote-debugging-pipe", "--no-sandbox", "--no-first-run", "--no-default-browser-check",
    "--allow-file-access-from-files", "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
    "--disable-background-networking", "--disable-component-update", "--disable-sync",
    "--disable-breakpad", "--force-color-profile=srgb", "--mute-audio",
    "--window-size=1920,1080", "--user-data-dir=" + profile,
  ];
  if (process.env.EP06_SOFTWARE === "1") args.push("--disable-gpu");
  const child = spawn(chrome, args, {stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"], windowsHide: true});
  const pending = new Map();
  let next = 0;
  let buffer = Buffer.alloc(0);
  let fatal;
  function failAll(error) {
    fatal = error;
    for (const req of pending.values()) {
      clearTimeout(req.timer);
      req.reject(error);
    }
    pending.clear();
  }
  child.on("exit", (code) => failAll(new Error("Chrome exited: " + code)));
  child.on("error", failAll);
  child.stdio[3].on("error", failAll);
  child.stdio[4].on("error", failAll);
  child.stdio[4].on("data", (data) => {
    buffer = Buffer.concat([buffer, data]);
    for (let cut; (cut = buffer.indexOf(0)) >= 0;) {
      const message = JSON.parse(buffer.subarray(0, cut).toString());
      buffer = buffer.subarray(cut + 1);
      if (!message.id || !pending.has(message.id)) continue;
      const req = pending.get(message.id);
      pending.delete(message.id);
      clearTimeout(req.timer);
      if (message.error) req.reject(new Error(message.error.message));
      else req.resolve(message.result);
    }
  });
  return {
    send(method, params = {}, sessionId) {
      if (fatal) return Promise.reject(fatal);
      return new Promise((resolve, reject) => {
        const id = ++next;
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(method + " timed out"));
        }, 45000);
        pending.set(id, { resolve, reject, timer });
        child.stdio[3].write(JSON.stringify({id, method, params, sessionId}) + "\0");
      });
    },
    close() { child.kill(); },
  };
}

async function openCanvas(browser) {
  const page = await browser.send("Target.createTarget", {url: "about:blank"});
  const {sessionId} = await browser.send("Target.attachToTarget", {targetId: page.targetId, flatten: true});
  const send = (method, params) => browser.send(method, params, sessionId);
  await send("Emulation.setDeviceMetricsOverride", {width, height, deviceScaleFactor: 1, mobile: false});
  const location = pathToFileURL(path.join(bundle, "episode-export.html")).href;
  const nav = await send("Page.navigate", {url: location});
  if (nav.errorText) throw new Error(nav.errorText);
  async function evaluate(expression) {
    const response = await send("Runtime.evaluate", {expression, awaitPromise: true, returnByValue: true});
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
    return response.result.value;
  }
  let loaded = false;
  for (let attempt = 0; attempt < 240; attempt++) {
    loaded = await evaluate("typeof window.renderEpisodeFrame === 'function'");
    if (loaded) break;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  if (!loaded) throw new Error("Episode bundle did not load");
  return {
    async capture(frame) {
      await evaluate("window.renderEpisodeFrame(" + frame + ")");
      const screen = await send("Page.captureScreenshot", {format: "jpeg", quality: 92, fromSurface: true});
      return Buffer.from(screen.data, "base64");
    },
  };
}

function preparePage() {
  const original = fs.readFileSync(path.join(bundle, "index.html"), "utf8");
  const config = `
<style>html,body{margin:0;overflow:hidden; width:1920px; height:1080px}</style>
<script>Object.assign(window,{process:{env:{NODE_ENV:"production"}},remotion_initialFrame:0,
  remotion_inputProps:"{}",remotion_isMainTab:true,remotion_puppeteerTimeout:30000,
  remotion_audioEnabled:false,remotion_videoEnabled:true,remotion_logLevel:"warn",remotion_attempt:1});</script>
<script src="./bundle.js"></script>
<script>
const composition = "${composition}";
window.remotion_setBundleMode({
  type:"composition",compositionName:composition,serializedResolvedPropsWithSchema:"{}",
  compositionDurationInFrames:${total},compositionWidth:${width},compositionHeight:${height},
  compositionFps:${fps},compositionDefaultSampleRate:48000,
});
async function ready() {
  const started = performance.now();
  while (!window.remotion_renderReady || !window.remotion_setFrame) {
    if (window.remotion_cancelledError) throw new Error(window.remotion_cancelledError);
    if (performance.now() - started > 25000) throw new Error("Frame did not settle");
    await new Promise(resolve => requestAnimationFrame(resolve));
  }
  if (window.remotion_cancelledError) throw new Error(window.remotion_cancelledError);
}
window.renderEpisodeFrame = async (frame) => {
  await ready();
  window.remotion_setFrame(frame, composition, 1);
  await ready();
};
</script>`;
  fs.writeFileSync(path.join(bundle, "episode-export.html"), original.replace('<script src="./bundle.js"></script>', config));
}

function inspect(file) {
  const probe = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames,width,height,r_frame_rate", "-of", "json", file], {encoding:"utf8", windowsHide:true});
  return probe.status === 0 ? JSON.parse(probe.stdout).streams[0] : null;
}
function segmentName(index) {
  return path.join(out, (sample ? "sample-" : "segment-") + String(index).padStart(3, "0") + ".mp4");
}
function exportSegment(job) {
  if (outroV2 && job.stop <= 10153) {
    const originalUntouched = job.stop <= 690 || (job.first >= 800 && job.stop <= 3537);
    return path.join(originalUntouched ? baseline : naturalBaseline, path.basename(segmentName(job.index)));
  }
  const untouchedWalk = job.stop <= 690 || job.first >= 800;
  if (naturalPolish && untouchedWalk && job.stop <= 3537) {
    return path.join(baseline, path.basename(segmentName(job.index)));
  }
  if (handoffPolish && (job.stop <= 10566 || job.first >= 10599)) {
    return path.join(naturalBaseline, path.basename(segmentName(job.index)));
  }
  if (dhekiPolish && (job.stop <= 5128 || job.first >= 6747)) {
    return path.join(baseline, path.basename(segmentName(job.index)));
  }
  return segmentName(job.index);
}
function valid(file, frames) {
  if (!fs.existsSync(file)) return false;
  const stream = inspect(file);
  return stream?.width === width && stream.height === height && stream.r_frame_rate === "24/1" && Number(stream.nb_frames) === frames;
}
async function renderSegment(canvas, job) {
  const file = segmentName(job.index);
  const working = file.replace(".mp4", ".working.mp4");
  const encoder = codec === "h264_nvenc" ? ["-preset","p5","-rc","vbr","-cq","17","-b:v","0"] : ["-preset","veryfast","-crf","17","-threads","3"];
  const ff = spawn("ffmpeg", [
    "-v","error","-y","-f","image2pipe","-framerate",String(fps),"-c:v","mjpeg","-threads","2","-i","-",
    "-an","-c:v",codec,...encoder,"-pix_fmt","yuv420p",working,
  ], {stdio:["pipe","ignore","inherit"],windowsHide:true});
  let pipeFailure;
  ff.stdin.on("error", (error) => { pipeFailure = error; });
  const ffExit = once(ff,"exit");
  let frame = job.first;
  try {
    for(; frame < job.stop; frame++) {
      const pixels = await canvas.capture(frame);
      if (pipeFailure) throw pipeFailure;
      if (!ff.stdin.write(pixels)) await once(ff.stdin,"drain");
    }
    ff.stdin.end();
    const [code] = await ffExit;
    if (code !== 0 || !valid(working, job.stop - job.first)) throw new Error("Invalid segment " + job.index);
    fs.renameSync(working,file);
  } catch (error) {
    ff.stdin.destroy();
    ff.kill();
    throw new Error("Segment " + job.index + " failed at frame " + frame + ": " + error.message, {cause: error});
  }
}

async function main() {
  if (!Number.isInteger(workers) || workers < 1 || start < 0 || end > total) throw new Error("Invalid job range or worker count");
  fs.mkdirSync(out,{recursive:true});
  preparePage();
  const all = Array.from({length:Math.ceil((end-start)/chunkSize)},(_,index) => ({
    index, first:start + index * chunkSize, stop:Math.min(end,start + (index + 1)*chunkSize),
  }));
  const jobs = all.filter(job => {
    const file = exportSegment(job);
    const ready = valid(file, job.stop - job.first);
    if (!ready && file !== segmentName(job.index)) throw new Error("Baseline segment missing: " + file);
    return !ready;
  });
  let complete = all.length - jobs.length;
  log("Queue " + jobs.length + "/" + all.length + " segments at " + width + "x" + height + " using " + workers + " workers and " + codec);
  const elapsedStart = Date.now();
  let failure;
  await Promise.all(Array.from({length: Math.min(workers,jobs.length)}, (_,id) => (async () => {
    let browser;
    let canvas;
    let profile = 0;
    try {
      for (let job; !failure && (job = jobs.shift());) {
        const chunkStart = Date.now();
        let rendered = false;
        for (let attempt = 0; attempt < 3 && !rendered; attempt++) {
          try {
            if (!browser) {
              browser = launchBrowser((sample ? "sample-" : "") + id + "-" + profile++);
              canvas = await openCanvas(browser);
            }
            await renderSegment(canvas,job);
            rendered = true;
          } catch (error) {
            log(error.message + " (attempt " + (attempt + 1) + ")");
            browser?.close();
            browser = null;
            if (attempt === 2) throw error;
          }
        }
        complete++;
        log("Segment " + job.index + " frames " + job.first + "-" + (job.stop-1) + " in " + ((Date.now()-chunkStart)/1000).toFixed(1) + "s, " + complete + "/" + all.length + " complete");
      }
    } catch (error) {
      failure = error;
    } finally {
      browser?.close();
    }
  })()));
  if (failure) throw failure;
  log("Rendered in " + ((Date.now() - elapsedStart) / 1000).toFixed(1) + "s");
  if (sample) return;
  fs.writeFileSync(manifest,all.map(job => "file '" + exportSegment(job).split(path.sep).join("/") + "'").join("\n") + "\n");
  const original = process.env.EP06_MASTER_AUDIO || path.join(root, "public", "audio", outroV2 ? "ep06_svg_master_outro_v2.m4a" : "ep06_svg_master.m4a");
  const output = path.join(root, outroV2 ? "Episode_06_SVG_Restyle_Outro_V2.mp4" : naturalPolish ? "Episode_06_SVG_Restyle_Natural_Motion.mp4" : dhekiPolish ? "Episode_06_SVG_Restyle_Motion_Polish.mp4" : "Episode_06_SVG_Restyle.mp4");
  const working = path.join(out, "multiplexed.working.mp4");
  const mux = spawnSync("ffmpeg",["-v","error","-y","-f","concat","-safe","0","-i",manifest,"-i",original,
    "-map","0:v:0","-map","1:a:0","-c","copy","-movflags","+faststart",working],{stdio:"inherit",windowsHide:true});
  if (mux.status !== 0 || !valid(working,total)) throw new Error("Final MP4 did not match expected frames and dimensions");
  fs.renameSync(working,output);
  log("Export verified " + output);
}
main().catch(error => { console.error(error); process.exitCode = 1; });


