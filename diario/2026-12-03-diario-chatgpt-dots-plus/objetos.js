export default {
  portada({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.25;
    add(new THREE.SphereGeometry(0.6, 96, 64), M.pearl, [-1.9, 0.6, -0.3], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.8, 96, 64), M.silver, [-0.3, 0.8, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(1.05, 96, 64), M.blue, [1.7, 1.05, 0.3], [0, 0, 0], g);
  },
  llega({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(1.7, 1.7, 0.2, 96), M.pearl, [0, 0.1, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.8, 96, 64), M.blue, [0, 1.0, 0], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.4, 64, 48), M.white, [-2.3, 0.4, 0.4], [0, 0, 0], g);
    add(new THREE.SphereGeometry(0.4, 64, 48), M.silver, [2.3, 0.4, 0.2], [0, 0, 0], g);
  },
  planes({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const g = Group(); g.rotation.y = -0.35;
    [[0.8, M.silver], [1.4, M.white], [2.0, M.graphite], [2.6, M.blue]].forEach(([h, m], i) =>
      add(new RoundedBoxGeometry(1.0, h, 1.0, 6, 0.12), m, [-1.95 + i * 1.3, h / 2, 0], [0, 0, 0], g));
  },
  tareas({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    for (let i = 0; i < 3; i++) add(new RoundedBoxGeometry(3.0, 0.4, 2.0, 6, 0.1), i === 1 ? M.white : M.pearl, [0, 0.2 + i * 0.5, 0], [0, i * 0.08, 0], g);
    add(new THREE.SphereGeometry(0.6, 96, 64), M.blue, [0, 2.2, 0], [0, 0, 0], g);
  },
};
