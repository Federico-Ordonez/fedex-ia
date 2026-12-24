export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.95, 96, 64), M.pearl, [-0.6, 0.95, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.45, 0.07, 32, 128), M.blue, [-0.6, 0.95, 0], [Math.PI / 2.4, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.15, 1.15, 1.15, 6, 0.14), M.silver, [1.9, 0.575, 0.3], [0, 0.4, 0], g);
  },
  reemplaza({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.9, 1.9, 1.9, 6, 0.16), M.silver, [-1.2, 0.95, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.blue, [1.3, 0.55, 0.2], [0, 0.3, 0], g);
  },
  acceso({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.3;
    [M.graphite, M.white, M.blue].forEach((m, i) => add(new THREE.CylinderGeometry(0.75, 0.75, 1.0 + i * 0.5, 96), m, [-1.7 + i * 1.7, (1.0 + i * 0.5) / 2, 0], [0, 0, 0], g));
  },
  diario({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(2.6, 1.0, 1.8, 6, 0.14), M.pearl, [0, 0.5, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.7, 96, 64), M.blue, [0.2, 1.7, 0], [0, 0, 0], g);
  },
};
