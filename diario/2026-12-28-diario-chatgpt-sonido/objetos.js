export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.5, 2.0, 1.2, 6, 0.16), M.graphite, [-1.4, 1.0, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 64), M.silver, [-1.4, 1.3, 0.62], [Math.PI / 2, 0, 0], g);
    [0.9, 1.4, 1.9].forEach((r, i) => add(new THREE.TorusGeometry(r, 0.07, 24, 96, Math.PI * 0.9), i === 2 ? M.blue : M.blue, [0.1, 1.2, 0.2], [0, 0, -Math.PI * 0.45], g));
  },
  barras({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.3;
    [0.8, 1.7, 2.6, 1.3, 2.1].forEach((h, i) => add(new RoundedBoxGeometry(0.7, h, 0.7, 6, 0.12), i === 2 ? M.blue : M.pearl, [-1.8 + i * 0.9, h / 2, 0], [0, 0, 0], g));
  },
  pantalla({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.0, 1.9, 0.2, 6, 0.1), M.white, [-0.3, 1.7, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.12, 0.12, 0.7, 48), M.silver, [-0.3, 0.55, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.7, 0.8, 0.12, 64), M.silver, [-0.3, 0.06, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.8, 0.8, 0.8, 6, 0.12), M.blue, [2.2, 0.4, 0.4], [0, 0.4, 0], g);
  },
  limites({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(3.6, 0.22, 2.2, 6, 0.1), M.silver, [0, 0.11, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.pearl, [-1.2, 0.72, 0], [0, 0.2, 0], g);
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.white, [0, 0.72, 0], [0, -0.2, 0], g);
    add(new THREE.SphereGeometry(0.5, 64, 48), M.blue, [1.2, 0.72, 0], [0, 0, 0], g);
  },
};
