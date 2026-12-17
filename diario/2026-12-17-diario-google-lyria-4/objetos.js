export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    [1.0, 1.9, 2.8, 1.6, 0.9].forEach((h, i) => add(new RoundedBoxGeometry(0.8, h, 0.8, 6, 0.14), i === 2 ? M.blue : (i % 2 ? M.silver : M.graphite), [-2 + i * 1.0, h / 2, 0], [0, 0, 0], g));
  },
  plan({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(4.2, 0.24, 2.4, 6, 0.1), M.pearl, [0, 0.12, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.9, 0.9, 0.9, 6, 0.14), M.white, [-1.4, 0.69, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(0.9, 1.6, 0.9, 6, 0.14), M.blue, [0, 1.04, 0], [0, 0.1, 0], g);
    add(new RoundedBoxGeometry(0.9, 1.2, 0.9, 6, 0.14), M.silver, [1.4, 0.84, 0], [0, -0.2, 0], g);
  },
  disco({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(1.5, 1.5, 0.22, 96), M.graphite, [-0.6, 0.11, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.55, 0.55, 0.26, 96), M.blue, [-0.6, 0.35, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.white, [1.9, 0.55, 0.3], [0, 0.4, 0], g);
  },
  pista({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(4.6, 0.7, 1.0, 6, 0.16), M.white, [0, 0.35, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.3, 0.86, 1.06, 6, 0.16), M.blue, [0.3, 0.43, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.5, 64, 48), M.silver, [-2.9, 0.5, 0.2], [0, 0, 0], g);
  },
};
