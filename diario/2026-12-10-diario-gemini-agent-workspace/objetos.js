export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.95, 96, 64), M.pearl, [-0.6, 0.95, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.5, 0.07, 24, 120), M.blue, [-0.6, 0.95, 0], [Math.PI / 2.3, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.silver, [1.9, 0.55, 0.3], [0, 0.4, 0], g);
  },
  pasos({ RoundedBoxGeometry, cam, look, M, add, cyl, V, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    [0, 1, 2].forEach(i => add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.pearl, [-1.8 + i * 1.8, 0.55 + i * 0.5, 0], [0, 0, 0], g));
    cyl(V(-1.8, 1.7, 0), V(1.8, 2.7, 0), 0.07, M.blue, g);
  },
  planes({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    [0, 1, 2].forEach(i => add(new RoundedBoxGeometry(1.6, 0.6 + i * 0.6, 1.6, 6, 0.1), M.graphite, [-1.8 + i * 1.8, (0.6 + i * 0.6) / 2, 0], [0, 0, 0], g));
    add(new THREE.SphereGeometry(0.6, 64, 48), M.blue, [1.8, 1.8 + 0.6, 0], [0, 0, 0], g);
  },
  minis({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(1.1, 96, 64), M.pearl, [0, 1.1, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.42, 64, 48), M.blue, [2.0, 0.42, 0.4], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.42, 64, 48), M.silver, [-2.0, 0.42, 0.3], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.42, 64, 48), M.silver, [0.9, 0.42, 1.8], [0, 0, 0], g);
  },
};
