export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(2.2, 0.16, 2.9, 6, 0.06), M.pearl, [-0.6, 0.08, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(2.2, 0.16, 2.9, 6, 0.06), M.white, [-0.6, 0.26, 0], [0, 0.12, 0], g);
    add(new THREE.SphereGeometry(0.42, 64, 48), M.blue, [-0.2, 0.84, 0.3], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.silver, [1.9, 0.55, 0.4], [0, 0.4, 0], g);
  },
  tres({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [[M.pearl, 1.2], [M.blue, 1.9], [M.white, 1.5]].forEach(([m, h], i) => add(new RoundedBoxGeometry(1.1, h, 0.2, 6, 0.08), m, [-1.5 + i * 1.5, h / 2, 0], [0, 0, 0], g));
  },
  fechas({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const d = () => new THREE.CylinderGeometry(0.8, 0.8, 0.2, 96);
    for (let i = 0; i < 2; i++) add(d(), M.silver, [-1.3, 0.1 + i * 0.24, 0]);
    add(d(), M.silver, [0.1, 0.1, 0.2]);
    for (let i = 0; i < 4; i++) add(d(), i === 3 ? M.blue : M.silver, [1.5, 0.1 + i * 0.24, 0.3]);
  },
  agente({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.45;
    add(new RoundedBoxGeometry(3.2, 0.2, 2.4, 6, 0.08), M.pearl, [0, 0.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(2.0, 1.4, 0.08, 6, 0.06), M.white, [0, 0.9, -0.4], [-0.15, 0, 0], g);
    add(new THREE.SphereGeometry(0.5, 64, 48), M.blue, [1.0, 0.7, 0.6], [0, 0, 0], g);
  },
};
