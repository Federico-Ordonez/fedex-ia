export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    for (let i = 0; i < 4; i++) add(new RoundedBoxGeometry(2.6, 0.22, 1.8, 6, 0.08), M.pearl, [-0.8, 0.11 + i * 0.27, 0], [0, i * 0.12, 0], g);
    add(new THREE.SphereGeometry(0.85, 64, 48), M.blue, [1.9, 0.85, 0.3], [0, 0, 0], g);
  },
  ordena({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.6, 0);
    const g = Group(); g.rotation.y = -0.35;
    [M.pearl, M.silver, M.blue, M.white, M.pearl].forEach((m, i) => add(new RoundedBoxGeometry(0.95, 0.95, 0.95, 6, 0.14), m, [-2.2 + i * 1.1, 0.475, 0], [0, 0, 0], g));
  },
  pais({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(1.5, 96, 64), M.pearl, [0, 1.5, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 24), M.graphite, [0, 3.3, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.7, 0.45, 0.08, 4, 0.04), M.blue, [0.36, 3.5, 0], [0, 0, 0], g);
  },
  barras({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0.8, 1.4, 2.0, 2.8].forEach((h, i) => add(new RoundedBoxGeometry(0.9, h, 0.9, 6, 0.12), i === 3 ? M.blue : i % 2 ? M.silver : M.pearl, [-1.8 + i * 1.2, h / 2, 0], [0, 0, 0], g));
  },
};
