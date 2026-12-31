export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    const h = [1.0, 2.0, 1.4, 1.7];
    h.forEach((y, i) => add(new RoundedBoxGeometry(0.9, y, 0.9, 6, 0.12), i === 1 ? M.blue : (i % 2 ? M.silver : M.graphite), [-1.95 + i * 1.3, y / 2, 0], [0, 0, 0], g));
  },
  pistas({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(1.1, 1.1, 0.7, 96), M.pearl, [-1.7, 0.35, 0], [0, 0, 0], g);
    for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.75, 0.75, 0.2, 96), i === 0 ? M.blue : M.white, [1.7, 0.1 + i * 0.3, 0], [0, 0, 0], g);
  },
  instala({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(2.6, 1.3, 2.0, 6, 0.14), M.graphite, [0, 0.65, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(2.3, 0.18, 1.7, 6, 0.06), M.silver, [0, 1.32, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.7, 96, 64), M.blue, [0, 2.1, 0], [0, 0, 0], g);
  },
  onda({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.3;
    const h = [0.8, 1.4, 2.2, 1.2, 1.9, 0.9, 1.5];
    h.forEach((y, i) => add(new RoundedBoxGeometry(0.55, y, 0.55, 6, 0.1), i === 2 ? M.blue : M.pearl, [-1.95 + i * 0.65, y / 2, 0], [0, 0, 0], g));
  },
};
