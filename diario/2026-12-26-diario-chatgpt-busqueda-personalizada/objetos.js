export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.8, 96, 64), M.pearl, [-1.5, 0.8, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.55, 96, 64), M.silver, [0.5, 0.55, 0.3], [0, 0, 0], g);
    edgeBox(1.5, 0.9, 0, 1.6, 1.8, 1.6, 0.045, M.blue, g);
  },
  factores({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.35;
    [[M.pearl, 1.0], [M.white, 1.6], [M.blue, 2.2]].forEach(([m, h], i) => add(new RoundedBoxGeometry(1.0, h, 1.0, 6, 0.14), m, [-1.4 + i * 1.4, h / 2, 0], [0, 0, 0], g));
  },
  ayuda({ THREE, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.5;
    add(new THREE.CylinderGeometry(1.7, 1.7, 0.24, 96), M.pearl, [0, 0.12, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.62, 0.62, 1.5, 96), M.white, [0, 0.99, 0], [0, 0, 0], g);
    edgeBox(0, 1.24, 0, 2.0, 2.0, 2.0, 0.045, M.blue, g);
  },
  temporal({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(1.4, 1.4, 1.4, 6, 0.16), M.pearl, [-1.1, 0.7, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.4, 1.4, 1.4, 6, 0.16), M.blue, [1.1, 0.7, 0], [0, -0.3, 0], g);
  },
};
