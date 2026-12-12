export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.95, 96, 64), M.pearl, [-0.7, 0.95, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.5, 0.07, 32, 128), M.blue, [-0.7, 0.95, 0], [Math.PI / 2.6, 0, 0.3], g);
    add(new RoundedBoxGeometry(1.15, 1.15, 1.15, 6, 0.14), M.silver, [1.75, 0.575, 0.3], [0, 0.4, 0], g);
  },
  avanza({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.35;
    [0, 1, 2].forEach(i => add(new RoundedBoxGeometry(1.0, 1.0 - i * 0.0, 1.0, 6, 0.14), i === 2 ? M.blue : M.pearl, [-1.5 + i * 1.5, 0.5 + i * 0.35, 0], [0, 0, 0], g));
  },
  paises({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    for (let x = 0; x < 4; x++) for (let z = 0; z < 3; z++) add(new THREE.CylinderGeometry(0.42, 0.42, 0.2 + (x === 1 && z === 1 ? 0.9 : 0), 64), x === 1 && z === 1 ? M.blue : M.silver, [-1.5 + x * 1.0, 0.1 + (x === 1 && z === 1 ? 0.45 : 0), -1 + z * 1.0], [0, 0, 0], g);
  },
  permiso({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(0.5, 2.2, 0.5, 6, 0.1), M.graphite, [-1.4, 1.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(0.5, 2.2, 0.5, 6, 0.1), M.graphite, [1.4, 1.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(2.3, 0.28, 0.3, 6, 0.08), M.blue, [0, 1.3, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.45, 64, 48), M.pearl, [0, 0.45, 1.2], [0, 0, 0], g);
  },
};
