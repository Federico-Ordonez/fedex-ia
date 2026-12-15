export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.6, 0.22, 2.4, 6, 0.1), M.pearl, [0, 0.11, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(3.6, 2.2, 0.16, 6, 0.08), M.silver, [0, 1.3, -1.2], [-0.12, 0, 0], g);
    add(new THREE.ConeGeometry(0.4, 1.1, 48), M.blue, [0.6, 1.2, 0.5], [Math.PI, 0, 0.3], g);
  },
  mira({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(1.0, 96, 64), M.pearl, [0, 1.0, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.5, 0.09, 32, 128), M.blue, [0, 1.0, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.4, 64, 48), M.slate, [0, 1.0, 0.85], [0, 0, 0], g);
  },
  acceso({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    [M.graphite, M.slate, M.silver].forEach((m, i) => add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), m, [-1.7 + i * 1.3, 0.5, 0], [0, 0, 0], g));
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.blue, [2.2, 0.5, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 24), M.graphite, [2.2, 1.6, 0], [0, 0, 0], g);
  },
  rapido({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(1.1, 2.6, 1.1, 6, 0.14), M.silver, [-1.0, 1.3, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 0.5, 1.1, 6, 0.1), M.blue, [1.0, 0.25, 0], [0, 0, 0], g);
  },
};
