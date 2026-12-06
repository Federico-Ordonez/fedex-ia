export default {
  portada({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.4, 11); look(0, 1.2, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(1.5, 2.3, 0.45, 6, 0.2), M.pearl, [-0.4, 1.15, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 64), M.blue, [-0.4, 1.3, 0.25], [Math.PI / 2, 0, 0], g);
    add(new THREE.SphereGeometry(0.7, 64, 48), M.silver, [1.6, 0.7, 0.4], [0, 0, 0], g);
  },
  uno({ THREE, RoundedBoxGeometry, cam, look, M, add, Group }) {
    cam.position.set(0, 2.8, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.5;
    add(new RoundedBoxGeometry(1.6, 2.2, 0.4, 6, 0.2), M.pearl, [0, 1.1, 0], [0, 0, 0], g);
    add(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 64), M.blue, [0, 1.3, 0.22], [Math.PI / 2, 0, 0], g);
  },
  dos({ THREE, cam, look, M, add }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const disc = () => new THREE.CylinderGeometry(0.9, 0.9, 0.2, 96);
    for (let i = 0; i < 5; i++) add(disc(), i === 4 ? M.blue : M.silver, [0, 0.1 + i * 0.24, 0]);
  },
  tres({ THREE, RoundedBoxGeometry, cam, look, M, add, edgeBox, Group }) {
    cam.position.set(0, 3.0, 11); look(0, 1.0, 0);
    const g = Group(); g.rotation.y = -0.4;
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.pearl, [-1.3, 0.5, 0], [0, 0.3, 0], g);
    add(new RoundedBoxGeometry(1.0, 1.0, 1.0, 6, 0.14), M.blue, [1.5, 0.5, 0], [0, 0.3, 0], g);
    edgeBox(1.5, 0.75, 0, 1.9, 1.9, 1.9, 0.04, M.silver, g);
  },
};
