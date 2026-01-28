const canvas = document.getElementById("c");
const renderer = new THREE.WebGLRenderer({
  canvas,
  preserveDrawingBuffer: true,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight - 56);
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd9eeff);

const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
camera.position.set(6, 6, 6);
camera.lookAt(0, 0, 0);

const light1 = new THREE.DirectionalLight(0xffffff, 1);
light1.position.set(5, 10, 7);
scene.add(light1);

const light2 = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(light2);

// Sample placeholder cube (replace with GLTF model)
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0xffcc00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// GLTF Loader (use later)
/*
const loader = new THREE.GLTFLoader();
loader.load("model.glb", (gltf) => {
  scene.add(gltf.scene);
});
*/

function animate() {
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

// Export PNG
document.getElementById("capture").onclick = () => {
  const link = document.createElement("a");
  link.download = "step.png";
  link.href = renderer.domElement.toDataURL("image/png");
  link.click();
};

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight - 56);
});