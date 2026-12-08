export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    [0.9, 1.7, 2.6, 1.4, 0.8].forEach((h, i) => add(new RoundedBoxGeometry(0.7, h, 0.7, 6, 0.14), i === 2 ? M.blue : i % 2 ? M.silver : M.graphite, [-1.8 + i * 0.9, h / 2, 0], [0, 0, 0], g));
  },
  voz({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(1.0, 96, 64), M.pearl, [0, 1.2, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.7, 0.09, 24, 128), M.blue, [0, 1.2, 0], [1.2, 0.3, 0], g);
  },
  acceso({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.6, 0.3, 2.4, 6, 0.1), M.graphite, [0, 0.15, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.blue, [-0.8, 0.85, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(0.8, 0.8, 0.8, 6, 0.12), M.silver, [0.9, 0.7, 0.2], [0, -0.3, 0], g);
  },
  notas({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.45;
    for (let i = 0; i < 3; i++) add(new RoundedBoxGeometry(2.2, 0.16, 2.9, 6, 0.06), M.pearl, [0, 0.08 + i * 0.2, 0], [0, i * 0.08, 0], g);
    add(new RoundedBoxGeometry(2.2, 0.16, 2.9, 6, 0.06), M.blue, [0, 0.68, 0], [0, 0.25, 0], g);
  },
};
