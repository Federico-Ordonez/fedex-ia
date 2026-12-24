export default {
  portada({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.3, 0);
    const g = Group(); g.rotation.y = -0.3;
    for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(0.8, 0.8, 0.2, 96), M.pearl, [-1.3, 0.1 + i * 0.24, 0], [0, 0, 0], g);
    for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.8, 0.8, 0.2, 96), M.silver, [0.5, 0.1 + i * 0.24, 0.2], [0, 0, 0], g);
    add(new THREE.TorusGeometry(0.7, 0.09, 32, 96), M.blue, [2.1, 0.8, 0.3], [0, 0.4, 0], g);
  },
  precio({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const d = () => new THREE.CylinderGeometry(0.85, 0.85, 0.2, 96);
    for (let i = 0; i < 5; i++) add(d(), M.silver, [-1.2, 0.1 + i * 0.24, 0]);
    for (let i = 0; i < 5; i++) add(d(), i === 4 ? M.blue : M.white, [1.2, 0.1 + i * 0.24, 0.2]);
  },
  escalera({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    [M.blue, M.pearl, M.silver].forEach((m, i) => add(new RoundedBoxGeometry(1.3, 0.6 + i * 0.6, 1.3, 6, 0.12), m, [-1.5 + i * 1.5, (0.6 + i * 0.6) / 2, 0], [0, 0, 0], g));
  },
  doble({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 96), M.pearl, [-1.3, 0.6, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.8, 0.8, 2.4, 96), M.blue, [1.1, 1.2, 0.1], [0, 0, 0], g);
  },
};
