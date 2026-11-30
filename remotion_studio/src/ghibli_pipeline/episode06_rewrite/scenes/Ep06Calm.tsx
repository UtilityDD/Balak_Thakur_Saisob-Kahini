/**
 * Ep06Calm: ground cover (ferns, grass, flowers) that stays almost still.
 * Director note 2026-11-29: after the boys shake the mango boughs (Scene 04) the leaves and flowers kept "dancing" in
 * many places where nothing moves them. The shared PondBankGroundCover sways on `lifeF`; here the clock runs at 1/12
 * speed, so the plants only breathe with a very faint breeze. Wind or a creature touching them should drive any bigger
 * motion explicitly (as the Scene 04 boughs do). Drop-in for PondBankGroundCover; the shared library stays untouched.
 */
import React from "react";
import { PondBankGroundCover } from "../../episode04/Ep04PondLife";

/** 0 = plants stand still. Director 2026-11-29 (second note): no dancing leaves or flowers, least of all in the paddy field;
 *  even 1/12 speed still read as dancing. Creatures (butterflies, sparrows) and the Scene 04 boughs keep their own clocks. */
export const EP06_CALM_RATE = 0;

export const CalmGroundCover: React.FC<React.ComponentProps<typeof PondBankGroundCover>> = (props) => (
  <PondBankGroundCover {...props} lifeF={props.lifeF * EP06_CALM_RATE} />
);
