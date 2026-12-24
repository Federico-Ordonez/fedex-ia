export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(3.6, 2.2, 0.2, 6, 0.1), M.graphite, [-0.4, 1.3, -0.6], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.blue, [0.3, 0.5, 0.9], [0, 0.4, 0], g);
    add(new THREE.SphereGeometry(0.55, 64, 48), M.silver, [-1.6, 0.55, 0.9], [0, 0, 0], g);
  },
  ventanas({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.3, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(3.2, 2.0, 0.16, 6, 0.1), M.silver, [-0.5, 1.1, -0.7], [0, 0, 0], g);
    add(new RoundedBoxGeometry(3.2, 2.0, 0.16, 6, 0.1), M.pearl, [0.5, 0.9, 0.2], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.9, 0.9, 0.5, 6, 0.12), M.blue, [0.9, 0.7, 0.55], [0, 0, 0], g);
  },
  paises({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new RoundedBoxGeometry(5.0, 0.24, 2.2, 6, 0.1), M.graphite, [0, 0.12, 0], [0, 0, 0], g);
    [-1.65, -0.55, 0.55, 1.65].forEach(x => add(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 64), M.blue, [x, 0.84, 0], [0, 0, 0], g));
  },
  delega({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(0.9, 0.9, 1.3, 96), M.pearl, [-0.8, 0.65, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.55, 64, 48), M.blue, [-0.8, 1.85, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.white, [1.6, 0.55, 0.3], [0, 0.4, 0], g);
  },
};
