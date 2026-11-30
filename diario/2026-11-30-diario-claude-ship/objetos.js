export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.35;
    [-2.0, -0.7].forEach(x => add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.pearl, [x, 0.55, 0], [0, 0, 0], g));
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.silver, [0.6, 0.55, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.3, 1.3, 1.3, 6, 0.16), M.blue, [2.1, 0.65, 0.5], [0, 0.4, 0], g);
  },
  revisa({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.6, 0);
    const g = Group(); g.rotation.y = -0.35;
    [M.pearl, M.silver, M.blue].forEach((m, i) => add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), m, [-1.6 + i * 1.6, 0.55, 0], [0, 0, 0], g));
  },
  planes({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.5;
    add(new RoundedBoxGeometry(3.4, 0.24, 3.4, 6, 0.1), M.graphite, [0, 0.12, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.62, 0.62, 1.5, 96), M.white, [0, 0.99, 0], [0, 0, 0], g);
    edgeBox(0, 1.24, 0, 2.0, 2.0, 2.0, 0.045, M.blue, g);
  },
  equipo({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.2;
    [[M.pearl, -1.9], [M.silver, 0], [M.blue, 1.9]].forEach(([m, x]) => add(new THREE.SphereGeometry(0.85, 96, 64), m, [x, 0.85, 0], [0, 0, 0], g));
  },
};
