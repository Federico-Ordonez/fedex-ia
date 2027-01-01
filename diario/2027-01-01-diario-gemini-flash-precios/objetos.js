export default {
  portada({ THREE, cam, look, M, add }) {
    cam.position.set(0, 2.8, 11); look(0, 1.2, 0);
    const disc = () => new THREE.CylinderGeometry(0.85, 0.85, 0.2, 96);
    for (let i = 0; i < 3; i++) add(disc(), M.silver, [-1.3, 0.1 + i * 0.24, 0]);
    for (let i = 0; i < 6; i++) add(disc(), i === 5 ? M.blue : M.silver, [1.3, 0.1 + i * 0.24, 0.2]);
  },
  doble({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.14), M.pearl, [-1.2, 0.55, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.1, 2.2, 1.1, 6, 0.14), M.blue, [1.2, 1.1, 0], [0, 0, 0], g);
  },
  niveles({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0.8, 1.2, 1.7, 2.3].forEach((h, i) => add(new RoundedBoxGeometry(0.95, h, 0.95, 6, 0.12), i === 3 ? M.blue : M.graphite, [-1.95 + i * 1.3, h / 2, 0], [0, 0, 0], g));
  },
  factura({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const coin = () => new THREE.CylinderGeometry(0.95, 0.95, 0.18, 96);
    for (let i = 0; i < 4; i++) add(coin(), M.silver, [0, 0.09 + i * 0.22, 0]);
    add(coin(), M.blue, [0.15, 0.09 + 4 * 0.22, 0.1]);
  },
};
