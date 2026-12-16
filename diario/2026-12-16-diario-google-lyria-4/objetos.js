export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new THREE.CylinderGeometry(1.3, 1.3, 0.16, 96), M.silver, [-0.5, 0.08, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(0.75, 0.09, 24, 96), M.blue, [-0.5, 0.2, 0], [Math.PI / 2, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.graphite, [1.7, 0.55, 0.3], [0, 0.4, 0], g);
  },
  partes({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [1.0, 1.8, 1.3, 2.2, 0.9].forEach((h, i) => add(new RoundedBoxGeometry(0.7, h, 0.7, 6, 0.12), i === 3 ? M.blue : M.pearl, [-1.9 + i * 0.95, h / 2, 0], [0, 0, 0], g));
  },
  escalones({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.5;
    [0.6, 1.2, 1.8].forEach((h, i) => add(new RoundedBoxGeometry(1.3, h, 1.6, 6, 0.12), i === 2 ? M.blue : M.silver, [-1.4 + i * 1.4, h / 2, 0], [0, 0, 0], g));
  },
  mezcla({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(4, 0.24, 2.4, 6, 0.1), M.pearl, [0, 0.12, 0], [0, 0, 0], g);
    [[-1.3, M.white, 1.3], [0, M.blue, 1.9], [1.3, M.white, 1.0]].forEach(([x, m, h]) => add(new THREE.CylinderGeometry(0.4, 0.4, h, 64), m, [x, 0.24 + h / 2, 0], [0, 0, 0], g));
  },
};
