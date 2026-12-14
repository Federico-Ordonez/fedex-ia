export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.5;
    [M.pearl, M.blue, M.white].forEach((m, i) => add(new RoundedBoxGeometry(2.8, 0.14, 2.0, 6, 0.06), m, [i * 0.25 - 0.25, 0.1 + i * 0.7, i * 0.2], [0, 0, 0], g));
  },
  capas({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.8, 0);
    const g = Group(); g.rotation.y = -0.3;
    add(new THREE.SphereGeometry(0.8, 96, 64), M.blue, [-1.4, 1.6, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.4, 1.4, 1.4, 6, 0.14), M.pearl, [1.3, 0.7, 0], [0, 0.4, 0], g);
  },
  planes({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 1.1, 0);
    const disc = () => new THREE.CylinderGeometry(0.8, 0.8, 0.2, 96);
    for (let i = 0; i < 4; i++) add(disc(), M.silver, [-1.3, 0.1 + i * 0.24, 0]);
    for (let i = 0; i < 10; i++) add(disc(), i === 9 ? M.blue : M.silver, [1.3, 0.1 + i * 0.24, 0.2]);
  },
  sticker({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 0.9, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(3.2, 0.2, 2.4, 6, 0.1), M.pearl, [0, 0.1, 0], [0, 0, 0], g);
    add(new RoundedBoxGeometry(1.2, 1.2, 1.2, 6, 0.14), M.blue, [0, 0.8, 0], [0, 0.5, 0], g);
  },
};
