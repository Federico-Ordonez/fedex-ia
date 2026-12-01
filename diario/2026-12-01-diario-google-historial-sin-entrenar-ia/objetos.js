export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(2.0, 1.6, 1.0, 6, 0.16), M.pearl, [0, 0.8, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(0.6, 0.15, 32, 64, Math.PI), M.graphite, [0, 1.6, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.blue, [2.0, 0.5, 0.4], [0, 0.4, 0], g);
  },
  ajuste({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.3;
    const pill = (x, on) => { add(new THREE.CapsuleGeometry(0.45, 1.4, 16, 48), on ? M.white : M.silver, [x, 0.45, 0], [0, 0, Math.PI / 2], g); add(new THREE.SphereGeometry(0.4, 64, 48), on ? M.blue : M.slate, [x + (on ? 0.7 : -0.7), 0.5, 0.2], [0, 0, 0], g); };
    pill(-1.45, true); pill(1.25, false);
  },
  mundo({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.5, 0);
    add(new THREE.CylinderGeometry(0.9, 1.1, 0.25, 64), M.graphite, [0, 0.12, 0]);
    add(new THREE.SphereGeometry(1.3, 96, 64), M.pearl, [0, 1.6, 0]);
    const r = add(new THREE.TorusGeometry(1.9, 0.07, 24, 128), M.blue, [0, 1.6, 0], [1.2, 0.3, 0]);
  },
  futuro({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.45;
    for (let i = 0; i < 4; i++) add(new RoundedBoxGeometry(1.1, 0.5 + i * 0.5, 1.1, 6, 0.1), i === 3 ? M.blue : M.pearl, [-1.9 + i * 1.3, (0.5 + i * 0.5) / 2, 0], [0, 0, 0], g);
  },
};
