// Objetos 3D del post.
export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new RoundedBoxGeometry(1.5, 2.6, 0.22, 6, 0.1), M.graphite, [0, 1.3, 0], [0, 0, 0], g);
    edgeBox(0, 1.3, 0.25, 2.1, 3.2, 0.3, 0.045, M.blue, g);
  },
  preview({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.7, 2.2, 0.2, 6, 0.08), M.pearl, [-1.2, 1.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.7, 2.2, 0.2, 6, 0.08), M.white, [1.2, 1.1, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.5, 64, 48), M.blue, [1.2, 1.1, 0.3], [0, 0, 0], g);
  },
  planes({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [[M.silver, 0.8], [M.pearl, 1.4], [M.blue, 2.0]].forEach(([m, h], i) => add(new RoundedBoxGeometry(1.1, h, 1.1, 6, 0.1), m, [-1.4 + i * 1.4, h / 2, 0], [0, 0, 0], g));
  },
  mac({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.0, 0.2, 2.0, 6, 0.08), M.pearl, [-0.4, 0.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(3.0, 1.8, 0.16, 6, 0.08), M.white, [-0.4, 1.1, -0.9], [-0.15, 0, 0], g);
    add(new RoundedBoxGeometry(0.9, 0.9, 0.9, 6, 0.12), M.blue, [2.1, 0.45, 0.3], [0, 0.4, 0], g);
  },
};
