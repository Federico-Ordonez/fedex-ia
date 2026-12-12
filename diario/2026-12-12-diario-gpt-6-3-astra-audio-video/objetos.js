export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.95, 96, 64), M.pearl, [-0.6, 0.95, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.5, 0.07, 32, 128), M.blue, [-0.6, 0.95, 0], [Math.PI / 2.4, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.silver, [1.9, 0.55, 0.3], [0, 0.4, 0], g);
  },
  onda({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.3;
    const h = [0.7, 1.4, 2.2, 1.6, 2.6, 1.2, 0.8];
    h.forEach((v, i) => add(new RoundedBoxGeometry(0.6, v, 0.6, 6, 0.14), i === 4 ? M.blue : (i % 2 ? M.white : M.pearl), [-1.95 + i * 0.65, v / 2, 0], [0, 0, 0], g));
  },
  escalera({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0.6, 1.0, 1.4, 1.8, 2.3].forEach((v, i) => add(new RoundedBoxGeometry(0.95, v, 0.95, 6, 0.14), i === 4 ? M.blue : M.silver, [-2.0 + i * 1.0, v / 2, 0], [0, 0, 0], g));
  },
  reloj({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new THREE.CylinderGeometry(1.2, 1.2, 0.3, 96), M.pearl, [-1.0, 0.15, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 96), M.blue, [-1.0, 0.45, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.2, 1.2, 1.2, 6, 0.14), M.silver, [1.4, 0.6, 0.2], [0, 0.4, 0], g);
  },
};
