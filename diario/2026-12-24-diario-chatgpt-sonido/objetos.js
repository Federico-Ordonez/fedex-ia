export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.6, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    const h = [1.0, 1.8, 2.8, 1.8, 1.0];
    h.forEach((v, i) => add(new RoundedBoxGeometry(0.8, v, 0.8, 6, 0.12), i === 2 ? M.blue : (i % 2 ? M.graphite : M.silver), [-2.0 + i * 1.0, v / 2, 0], [0, 0, 0], g));
  },
  ondas({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.8, 96, 64), M.pearl, [0, 0.8, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.5, 0.07, 32, 128), M.white, [0, 0.8, 0], [Math.PI / 2, 0, 0], g);
    add(new THREE.TorusGeometry(2.2, 0.07, 32, 128), M.silver, [0, 0.8, 0], [Math.PI / 2, 0, 0], g);
    add(new THREE.SphereGeometry(0.28, 64, 48), M.blue, [1.5, 0.8, 0], [0, 0, 0], g);
  },
  planes({ RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.7, 0);
    const g = Group(); g.rotation.y = -0.35;
    [M.graphite, M.graphite, M.graphite, M.blue].forEach((m, i) => add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), m, [-1.95 + i * 1.3, 0.5, 0], [0, 0, 0], g));
  },
  ambiente({ THREE, cam, look, M, add, Group }) {
    cam.position.set(0, 3.2, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 96), M.pearl, [0, 0.7, 0], [0, 0, 0], g);
    add(new THREE.TorusGeometry(1.1, 0.1, 32, 128), M.blue, [0, 2.3, 0], [Math.PI / 2, 0, 0], g);
  },
};
