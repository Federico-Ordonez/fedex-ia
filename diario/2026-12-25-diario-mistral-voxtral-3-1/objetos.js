export default {
  portada({ THREE, cam, look, M, add }) {
    cam.position.set(0, 4.2, 10); look(0, 0.4, 0);
    const ring = (r, m, y) => add(new THREE.TorusGeometry(r, 0.14, 32, 128), m, [0, y, 0], [Math.PI / 2, 0, 0]);
    ring(2.1, M.silver, 0.14); ring(1.45, M.pearl, 0.14); ring(0.8, M.white, 0.14);
    add(new THREE.SphereGeometry(0.42, 64, 48), M.blue, [0, 0.42, 0]);
  },
  cuatro({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [[1.0, M.pearl], [1.7, M.white], [1.35, M.blue], [2.1, M.pearl]].forEach(([h, m], i) =>
      add(new THREE.CylinderGeometry(0.5, 0.5, h, 96), m, [-2.0 + i * 1.35, h / 2, 0], [0, 0, 0], g));
  },
  vista({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.45;
    add(new RoundedBoxGeometry(3.6, 0.24, 3.0, 6, 0.1), M.graphite, [0, 0.12, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.3, 1.3, 1.3, 6, 0.14), M.white, [0, 0.89, 0], [0, 0.3, 0], g);
    edgeBox(0, 1.04, 0, 2.2, 1.8, 2.2, 0.045, M.blue, g);
  },
  precio({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.3;
    [1.05, 0.85, 0.65, 0.45].forEach((r, i) =>
      add(new THREE.CylinderGeometry(r, r, 0.38, 96), i === 3 ? M.blue : M.silver, [-1.9 + i * 1.3, 0.19, 0], [0, 0, 0], g));
  },
};
