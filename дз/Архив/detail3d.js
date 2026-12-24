// ===== ДЗ, часть 2. 3D-модель на странице «Подробнее» (Three.js) =====
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function initGamepadViewer(container, modelUrl = 'models/gamepad.glb') {
  // Scene — «мир» с объектами и светом
  const scene = new THREE.Scene();

  // Camera — откуда смотрим
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
  const startPosition = new THREE.Vector3(0, 1.6, 3.4);
  camera.position.copy(startPosition);

  // Renderer — рисует сцену в canvas
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  // Свет
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 5, 4);
  scene.add(sun);
  const back = new THREE.DirectionalLight(0x7c6cff, 1.0);
  back.position.set(-4, 2, -3);
  scene.add(back);

  // OrbitControls — вращение мышью
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.minDistance = 1.5;
  controls.maxDistance = 8;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 2;

  // Центрируем модель, ставим на «пол» и приводим к одному размеру
  function placeModel(model) {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    model.scale.setScalar(2.6 / Math.max(size.x, size.y, size.z));
    const box2 = new THREE.Box3().setFromObject(model);
    const center = box2.getCenter(new THREE.Vector3());
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= box2.min.y;
    scene.add(model);
    controls.target.set(0, 0.5, 0);
  }

  // GLTFLoader — загрузка .glb (если файла нет, рисуем запасной геймпад)
  new GLTFLoader().load(modelUrl, (gltf) => placeModel(gltf.scene), undefined,
    () => placeModel(createFallbackGamepad()));

  // Цикл анимации
  let animationId;
  function animate() {
    animationId = requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  return {
    toggleAutoRotate: () => { controls.autoRotate = !controls.autoRotate; },
    resetView: () => { camera.position.copy(startPosition); controls.target.set(0, 0.5, 0); controls.update(); },
    dispose: () => { cancelAnimationFrame(animationId); renderer.dispose(); },
  };
}

function createFallbackGamepad() {
  const group = new THREE.Group();
  const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
  group.add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 1.2), mat(0x2b2f3a)));
  for (const x of [-1.05, 1.05]) {
    const grip = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 24), mat(0x2b2f3a));
    grip.position.set(x, -0.2, 0.15);
    grip.scale.set(0.9, 1.2, 1.3);
    group.add(grip);
  }
  for (const x of [-0.5, 0.5]) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.15, 24), mat(0x111111));
    stick.position.set(x, 0.3, 0.25);
    group.add(stick);
  }
  return group;
}
