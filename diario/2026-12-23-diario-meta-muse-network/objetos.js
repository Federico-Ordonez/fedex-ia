export default {
  portada({ THREE, cam, look, M, add, cyl, V, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.9, 96, 64), M.pearl, [-1.6, 0.9, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.9, 96, 64), M.silver, [1.6, 0.9, 0], [0, 0, 0], g);
    cyl(V(-0.7, 0.9, 0), V(0.7, 0.9, 0), 0.16, M.blue, g);
  },
  conecta({ RoundedBoxGeometry, cam, look, M, add, cyl, V, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 0.6, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.3, 1.3, 1.3, 6, 0.14), M.pearl, [-1.8, 0.65, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.3, 1.3, 1.3, 6, 0.14), M.white, [1.8, 0.65, 0], [0, -0.3, 0], g);
    cyl(V(-1.1, 0.65, 0), V(1.1, 0.65, 0), 0.14, M.blue, g);
  },
  alcance({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.4, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.8, 96, 64), M.blue, [0, 0.8, 0], [0, 0, 0], g);
    [[-2.2, 0], [2.2, 0], [0, -2.2], [0, 2.2]].forEach(([x, z]) => add(new THREE.SphereGeometry(0.5, 64, 48), M.pearl, [x, 0.5, z], [0, 0, 0], g));
  },
  control({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.4, 0.24, 3.4, 6, 0.1), M.silver, [0, 0.12, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.8, 96, 64), M.pearl, [0, 1.04, 0], [0, 0, 0], g);
    edgeBox(0, 1.24, 0, 2.0, 2.0, 2.0, 0.045, M.blue, g);
  },
};
