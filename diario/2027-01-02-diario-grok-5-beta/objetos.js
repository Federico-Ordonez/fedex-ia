export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new RoundedBoxGeometry(0.9, 2.6, 1.2, 6, 0.14), M.pearl, [-1.3, 1.3, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.9, 2.6, 1.2, 6, 0.14), M.silver, [1.3, 1.3, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.6, 96, 64), M.blue, [0, 0.6, 1.2], [0, 0, 0], g);
  },
  modelo({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.3, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new THREE.TorusGeometry(1.3, 0.3, 48, 128), M.pearl, [0, 1.5, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.6, 96, 64), M.blue, [0, 1.5, 0], [0, 0, 0], g);
  },
  acceso({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(5.2, 0.24, 1.8, 6, 0.1), M.graphite, [0, 0.12, 0], [0, 0, 0], g);
    [M.white, M.white, M.blue, M.white].forEach((m, i) => add(new RoundedBoxGeometry(0.95, 0.95, 0.95, 6, 0.14), m, [-1.8 + i * 1.2, 0.72, 0], [0, 0, 0], g));
  },
  mitad({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    add(new THREE.CylinderGeometry(0.85, 0.85, 2.6, 96), M.silver, [-1.3, 1.3, 0]);
    add(new THREE.CylinderGeometry(0.85, 0.85, 1.3, 96), M.blue, [1.3, 0.65, 0.2]);
  },
};
