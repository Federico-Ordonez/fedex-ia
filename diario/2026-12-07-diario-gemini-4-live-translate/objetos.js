export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new RoundedBoxGeometry(1.5, 1.8, 0.9, 6, 0.16), M.pearl, [-1.9, 0.9, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.5, 1.8, 0.9, 6, 0.16), M.silver, [1.9, 0.9, 0], [0, -0.3, 0], g);
    add(new THREE.SphereGeometry(0.6, 64, 48), M.blue, [0, 0.6, 0], [0, 0, 0], g);
  },
  voz({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0.5, 1.1, 1.7, 1.1, 0.5].forEach((h, i) => add(new THREE.CylinderGeometry(0.28, 0.28, h, 48), i === 2 ? M.blue : M.silver, [-1.3 + i * 0.65, h / 2, 0], [0, 0, 0], g));
  },
  mapa({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(1.2, 1.2, 1.2, 6, 0.14), M.graphite, [-1.6, 0.6, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.2, 1.9, 1.2, 6, 0.14), M.blue, [0, 0.95, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.2, 0.8, 1.2, 6, 0.14), M.white, [1.6, 0.4, 0], [0, 0, 0], g);
  },
  cliente({ THREE, cam, look, M, add, cyl, V, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.8, 64, 48), M.white, [-1.6, 0.8, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.8, 64, 48), M.pearl, [1.6, 0.8, 0], [0, 0, 0], g);
    cyl(V(-0.8, 0.8, 0), V(0.8, 0.8, 0), 0.14, M.blue, g);
  },
};
