export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.35;
    add(new RoundedBoxGeometry(3.4, 0.22, 2.4, 6, 0.09), M.graphite, [0, 0.11, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(0.95, 0.14, 48, 128), M.blue, [0.3, 1.4, 0.9], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 48), M.silver, [1.2, 0.55, 0.9], [0, 0, -0.75], g);
  },
  datos({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.35;
    [1.0, 1.7, 2.4, 1.3].forEach((h, i) => add(new RoundedBoxGeometry(0.9, h, 0.9, 6, 0.12), i === 2 ? M.blue : M.pearl, [-1.95 + i * 1.3, h / 2, 0], [0, 0, 0], g));
  },
  alcance({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11.5); look(0, 0.6, 0);
    const g = Group(); g.rotation.y = -0.4;
    for (let i = 0; i < 5; i++) add(new RoundedBoxGeometry(0.85, 0.85, 0.85, 6, 0.12), i === 1 ? M.blue : (i < 3 ? M.white : M.graphite), [-2.2 + i * 1.1, 0.425, 0], [0, 0, 0], g);
  },
  actualiza({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.TorusGeometry(1.1, 0.3, 48, 128), M.pearl, [0, 0.3, 0], [Math.PI / 2, 0, 0], g);
    add(new THREE.SphereGeometry(0.6, 96, 64), M.blue, [0, 1.35, 0], [0, 0, 0], g);
  },
};
