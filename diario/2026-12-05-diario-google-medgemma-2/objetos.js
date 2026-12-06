export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new RoundedBoxGeometry(2.0, 2.0, 2.0, 6, 0.16), M.pearl, [-0.6, 1.0, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.2, 0.36, 0.3, 6, 0.1), M.blue, [-0.6, 1.0, 1.05], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.36, 1.2, 0.3, 6, 0.1), M.blue, [-0.6, 1.0, 1.05], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.7, 64, 48), M.silver, [1.7, 0.7, 0.3], [0, 0, 0], g);
  },
  modelo({ THREE, RoundedBoxGeometry, cam, look, M, add, cyl, V, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [M.pearl, M.white, M.blue, M.pearl].forEach((m, i) => add(new RoundedBoxGeometry(2.4, 0.32, 1.7, 6, 0.1), m, [-0.5 + (i % 2) * 0.15, 0.16 + i * 0.36, 0], [0, 0, 0], g));
    add(new THREE.TorusGeometry(0.55, 0.1, 24, 64), M.silver, [1.9, 0.75, 0.6], [0, 0.4, 0], g);
    cyl(V(2.2, 0.35, 0.7), V(2.7, -0.0, 0.8), 0.1, M.silver, g);
  },
  tamanos({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(2.2, 2.2, 2.2, 6, 0.16), M.pearl, [-1.2, 1.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.9, 0.9, 0.9, 6, 0.12), M.blue, [1.4, 0.45, 0.4], [0, 0.3, 0], g);
  },
  limite({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(0.3, 2.0, 3.2, 6, 0.1), M.white, [0.9, 1.0, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.3, 0.3, 3.4, 6, 0.1), M.silver, [0.9, 2.1, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.75, 64, 48), M.blue, [-1.3, 0.75, 0], [0, 0, 0], g);
  },
};
