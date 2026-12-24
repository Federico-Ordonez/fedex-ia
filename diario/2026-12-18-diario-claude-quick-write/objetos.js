export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(3.0, 0.2, 2.2, 6, 0.1), M.pearl, [-0.4, 0.1, 0], [0, 0, 0], g);
    add(new THREE.CapsuleGeometry(0.5, 1.3, 16, 48), M.blue, [-0.4, 1.25, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.7, 64, 48), M.silver, [2.0, 0.7, 0.4], [0, 0, 0], g);
  },
  voz({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0.8, 1.6, 1.1, 2.0, 1.3].forEach((h, i) => add(new RoundedBoxGeometry(0.55, h, 0.55, 6, 0.1), M.pearl, [-2.2 + i * 0.85, h / 2, 0], [0, 0, 0], g));
    add(new RoundedBoxGeometry(0.2, 2.2, 0.35, 6, 0.08), M.blue, [2.2, 1.1, 0], [0, 0, 0], g);
  },
  sistemas({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.4;
    [M.graphite, M.silver, M.blue].forEach((m, i) => add(new RoundedBoxGeometry(1.4, 1.4, 1.4, 6, 0.14), m, [-1.9 + i * 1.9, 0.7, 0], [0, 0.3, 0], g));
  },
  campo({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(4.0, 0.3, 2.2, 6, 0.1), M.pearl, [0, 0.15, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.22, 1.2, 0.4, 6, 0.08), M.blue, [-0.9, 0.9, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.6, 64, 48), M.white, [1.2, 0.9, 0], [0, 0, 0], g);
  },
};
