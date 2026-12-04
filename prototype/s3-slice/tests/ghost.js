// Ghosting check for the temporal haze. The same motion runs twice: history on (0.88) and history off (0).
// Each run walks the camera along the path and sweeps the Seeker across the view, then takes a frame mid-motion.
// Compare the two frames: a ghost shows as light left behind where the beam or a silhouette has already moved.
// Needs `P` (file prefix) defined before this text.
const out = {};
for (const [tag, taa] of [['on', 0.88], ['off', 0]]) {
  s.debug({ taa });
  s.setProgress(0.5); s.aim(-0.6, -0.1); s.step(30);
  for (let i = 0; i < 24; i++) { s.setProgress(0.5 + i * 0.003); s.aim(-0.6 + i * 0.06, -0.1); s.step(1); }
  await shot(P + 'ghost_walk_' + tag);
  // fast Seeker whip with the camera still
  for (let i = 0; i < 8; i++) { s.aim(0.8 - i * 0.2, 0.0); s.step(1); }
  await shot(P + 'ghost_whip_' + tag);
  out[tag] = s.camera();
}
s.debug({ taa: 0.88 });
return out;
