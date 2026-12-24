// Objetos 3D del post.
export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.5, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.7, 3.0, 0.22, 6, 0.12), M.pearl, [-0.5, 1.5, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 64), M.blue, [-0.5, 2.3, 0.15], [Math.PI / 2, 0, 0], g);
    add(new THREE.SphereGeometry(0.8, 64, 48), M.silver, [1.5, 0.8, 0.4], [0, 0, 0], g);
  },
  lente({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.45;
    add(new RoundedBoxGeometry(3.2, 0.24, 2.4, 6, 0.1), M.pearl, [0, 0.12, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.85, 0.85, 1.3, 96), M.silver, [0, 0.89, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 96), M.blue, [0, 1.58, 0], [0, 0, 0], g);
  },
  planes({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.3;
    [[1.0, M.silver], [1.6, M.graphite], [2.2, M.slate], [1.3, M.blue]].forEach(([h, m], i) =>
      add(new RoundedBoxGeometry(0.95, h, 0.95, 6, 0.12), m, [-2.0 + i * 1.35, h / 2, 0], [0, 0, 0], g));
  },
  pasos({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    [0.5, 1.0, 1.5].forEach((h, i) => add(new RoundedBoxGeometry(1.3, h, 1.3, 6, 0.12), M.pearl, [-1.5 + i * 1.5, h / 2, 0], [0, 0, 0], g));
    add(new THREE.SphereGeometry(0.5, 64, 48), M.blue, [1.5, 1.5 + 0.5, 0], [0, 0, 0], g);
  },
};
