import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = (id) => document.getElementById(id);
const canvas = $('cake3dCanvas');
const stage = $('viewerStage');
const statusNode = $('orderStatus');
$('footerYear').textContent = new Date().getFullYear();

const state = {
  icing: '#f2b2c4',
  flavour: 'chocolate',
  weight: '1',
  message: 'Happy Birthday!',
  decorations: { pearls: true, flowers: true, berries: false, choco: false }
};

let renderer, scene, camera, controls, cakeRoot, decorationGroups = {};
let icingMeshes = [], spongeMeshes = [], messageMesh, resizeObserver;

function setStatus(message, isError = false) {
  statusNode.textContent = message;
  statusNode.classList.toggle('status-error', isError);
}

function createRenderer() {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();
  scene.background = new THREE.Color('#fbf2e9');
  camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.set(3.55, 2.65, 4.15);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.73, 0);
  controls.minDistance = 3.1;
  controls.maxDistance = 7.5;
  controls.minPolarAngle = 0.28;
  controls.maxPolarAngle = Math.PI / 2 - 0.035;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;

  scene.add(new THREE.HemisphereLight(0xfff8ef, 0x8a6470, 2.0));
  const key = new THREE.DirectionalLight(0xfff5e9, 3.0);
  key.position.set(4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xf5d9e0, 1.0);
  fill.position.set(-4, 3, -3);
  scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: '#fbf2e9', roughness: 0.92 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.015;
  floor.receiveShadow = true;
  scene.add(floor);

  cakeRoot = new THREE.Group();
  // The exported model is Z-up; rotate it into Three.js Y-up space.
  cakeRoot.rotation.x = -Math.PI / 2;
  scene.add(cakeRoot);

  resizeObserver = new ResizeObserver(resizeRenderer);
  resizeObserver.observe(stage);
  resizeRenderer();
}

function resizeRenderer() {
  if (!renderer || !camera) return;
  const width = Math.max(stage.clientWidth, 1);
  const height = Math.max(stage.clientHeight, 1);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function recolourVertexMesh(mesh, hex) {
  const geometry = mesh.geometry;
  let attribute = geometry.getAttribute('color');
  if (!attribute) {
    const count = geometry.getAttribute('position').count;
    attribute = new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3);
    geometry.setAttribute('color', attribute);
  }
  if (!geometry.userData.originalColor) {
    geometry.userData.originalColor = new Float32Array(attribute.array);
  }
  const original = geometry.userData.originalColor;
  const itemSize = attribute.itemSize;
  const color = new THREE.Color(hex);
  for (let i = 0; i < attribute.count; i++) {
    const offset = i * itemSize;
    const oldR = original[offset] ?? 1;
    const oldG = original[offset + 1] ?? 1;
    const oldB = original[offset + 2] ?? 1;
    const luminance = Math.max(0.62, Math.min(1.12, oldR * 0.2126 + oldG * 0.7152 + oldB * 0.0722));
    attribute.setXYZ(i, color.r * luminance, color.g * luminance, color.b * luminance);
  }
  attribute.needsUpdate = true;
  if (mesh.material) {
    mesh.material.vertexColors = true;
    mesh.material.color.set('#ffffff');
    mesh.material.roughness = 0.58;
    mesh.material.metalness = 0;
    mesh.material.needsUpdate = true;
  }
}

function createPearls() {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ color: '#d2a24c', metalness: 0.72, roughness: 0.24 });
  for (let i = 0; i < 28; i++) {
    const angle = (Math.PI * 2 * i) / 28;
    const radius = i < 24 ? 1.02 : 0.24;
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), material);
    sphere.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 1.465);
    sphere.castShadow = true;
    group.add(sphere);
  }
  return group;
}

function createFlowers() {
  const group = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({ color: '#fff0dd', roughness: 0.48 });
  const centreMat = new THREE.MeshStandardMaterial({ color: '#d4a24d', metalness: 0.45, roughness: 0.3 });
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7 + 0.18;
    const cx = Math.cos(a) * 0.76;
    const cy = Math.sin(a) * 0.76;
    for (let p = 0; p < 5; p++) {
      const pa = (Math.PI * 2 * p) / 5;
      const petal = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), petalMat);
      petal.scale.set(1.2, 0.8, 0.42);
      petal.position.set(cx + Math.cos(pa) * 0.055, cy + Math.sin(pa) * 0.055, 1.455);
      group.add(petal);
    }
    const centre = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 10), centreMat);
    centre.position.set(cx, cy, 1.48);
    group.add(centre);
  }
  return group;
}

function createBerries() {
  const group = new THREE.Group();
  const berryMat = new THREE.MeshPhysicalMaterial({ color: '#b92942', roughness: 0.3, clearcoat: 0.65 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#557e50', roughness: 0.75 });
  for (let i = 0; i < 5; i++) {
    const a = (Math.PI * 2 * i) / 5 + 0.4;
    const x = Math.cos(a) * 0.48;
    const y = Math.sin(a) * 0.48;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 14), berryMat);
    berry.scale.set(0.82, 0.82, 1.15);
    berry.position.set(x, y, 1.49);
    group.add(berry);
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 5), leafMat);
    leaf.position.set(x, y, 1.57);
    group.add(leaf);
  }
  return group;
}

function createChocolatePieces() {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ color: '#54251d', roughness: 0.32 });
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 * i) / 5 + 0.22;
    const shard = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.23, 4), material);
    shard.position.set(Math.cos(angle) * 0.66, Math.sin(angle) * 0.66, 1.55);
    shard.rotation.x = 0.2;
    shard.rotation.y = 0.35;
    group.add(shard);
  }
  return group;
}

function createMessageTexture(text) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = 'rgba(255,250,242,0.90)';
  ctx.beginPath();
  ctx.roundRect(36, 42, 952, 172, 55);
  ctx.fill();
  ctx.strokeStyle = 'rgba(118,21,38,0.22)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#761526';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 82px Georgia, serif';
  let message = (text || '').trim();
  if (message.length > 20) message = message.slice(0, 20) + '…';
  ctx.fillText(message, 512, 130, 880);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function updateCakeMessage() {
  if (!cakeRoot) return;
  const text = state.message.trim();
  if (!text) {
    if (messageMesh) messageMesh.visible = false;
    return;
  }
  const texture = createMessageTexture(text);
  if (!messageMesh) {
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    messageMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.215), material);
    messageMesh.position.set(0, 0, 1.486);
    cakeRoot.add(messageMesh);
  } else {
    messageMesh.material.map?.dispose();
    messageMesh.material.map = texture;
    messageMesh.material.needsUpdate = true;
    messageMesh.visible = true;
  }
}

function applyDecorations() {
  if (!cakeRoot) return;
  Object.values(decorationGroups).forEach((group) => {
    if (group) cakeRoot.remove(group);
  });
  decorationGroups = {
    pearls: createPearls(),
    flowers: createFlowers(),
    berries: createBerries(),
    choco: createChocolatePieces()
  };
  Object.entries(decorationGroups).forEach(([key, group]) => {
    group.visible = !!state.decorations[key];
    cakeRoot.add(group);
  });
  updateCakeMessage();
}

function applyIcingColour(hex) {
  state.icing = hex;
  icingMeshes.forEach((mesh) => recolourVertexMesh(mesh, hex));
  document.querySelectorAll('.colour-swatch').forEach((button) => {
    button.classList.toggle('selected', button.dataset.colour.toLowerCase() === hex.toLowerCase());
  });
  $('customIcingColour').value = hex;
}

function applyFlavour(flavour) {
  state.flavour = flavour;
  const colours = { chocolate: '#5b291f', vanilla: '#d6b98b', redvelvet: '#8d293b' };
  spongeMeshes.forEach((mesh) => recolourVertexMesh(mesh, colours[flavour] || colours.chocolate));
}

async function loadCakeModel() {
  const modelParts = await Promise.all([1, 2, 3, 4].map(async (part) => {
    const url = 'assets/round-model-part-' + String(part).padStart(2, '0') + '.b64';
    const response = await fetch(url, { cache: 'force-cache' });
    if (!response.ok) throw new Error('3D model part ' + part + ' failed to load (' + response.status + ')');
    return response.text();
  }));
  if (!('DecompressionStream' in window)) throw new Error('This browser does not support compressed 3D models. Please use an updated Chrome, Edge or Safari browser.');
  const base64 = modelParts.join('').replace(/\s/g, '');
  const binary = atob(base64);
  const compressedBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) compressedBytes[i] = binary.charCodeAt(i);
  const compressedStream = new Blob([compressedBytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const glbBuffer = await new Response(compressedStream).arrayBuffer();
  const loader = new GLTFLoader();
  await new Promise((resolve, reject) => {
    loader.parse(glbBuffer, './', (gltf) => {
      const model = gltf.scene;
      model.traverse((object) => {
        if (!object.isMesh) return;
        object.castShadow = true;
        object.receiveShadow = true;
        if (object.name.includes('Buttercream') || object.name.includes('Icing')) icingMeshes.push(object);
        if (object.name.includes('Chocolate_Sponge')) spongeMeshes.push(object);
        if (object.material) {
          object.material = object.material.clone();
          object.material.roughness = 0.62;
          object.material.metalness = 0;
          if (object.geometry.getAttribute('color')) object.material.vertexColors = true;
        }
      });
      cakeRoot.add(model);
      resolve();
    }, reject);
  });
  applyFlavour(state.flavour);
  applyIcingColour(state.icing);
  applyDecorations();
  $('loadingState').hidden = true;
}

function setCakeScale() {
  // Weight changes visual scale only; bakery team confirms actual weight and price.
  const scaleByWeight = { '0.5': 0.88, '1': 1, '1.5': 1.06, '2': 1.12, '3': 1.2, '4': 1.27 };
  if (cakeRoot) cakeRoot.scale.setScalar(scaleByWeight[state.weight] || 1);
}

function animate() {
  requestAnimationFrame(animate);
  if (controls) controls.update();
  if (renderer && scene && camera) renderer.render(scene, camera);
}

function resetCamera() {
  camera.position.set(3.55, 2.65, 4.15);
  controls.target.set(0, 0.73, 0);
  controls.update();
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function snapshotBlob() {
  renderer.render(scene, camera);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 0.95));
}

function buildOrderSummary() {
  const selectedDecorations = Object.entries(state.decorations)
    .filter(([, active]) => active)
    .map(([name]) => ({ pearls: 'Gold pearls', flowers: 'Cream flowers', berries: 'Fresh berries', choco: 'Chocolate pieces' }[name]));
  const flavourNames = { chocolate: 'Chocolate', vanilla: 'Vanilla', redvelvet: 'Red velvet' };
  return [
    "Hello Anuradha's Cakes! I'd like to enquire about this custom cake.",
    '',
    'Cake design: Round 3D cake',
    'Weight: ' + (state.weight === '4' ? '4 kg+' : state.weight + ' kg'),
    'Sponge: ' + flavourNames[state.flavour],
    'Icing colour: ' + state.icing,
    'Decorations: ' + (selectedDecorations.length ? selectedDecorations.join(', ') : 'No extra decorations'),
    'Cake message: ' + (state.message || 'No message'),
    'Name: ' + $('customerName3d').value.trim(),
    'Mobile: ' + $('customerPhone3d').value.trim(),
    'Branch: ' + $('customerBranch3d').value,
    'Required date: ' + ($('customerDate3d').value || 'To be discussed'),
    'Extra details: ' + ($('customerNotes3d').value.trim() || 'None'),
    '',
    'I understand the preview is a design reference and the final price/design will be confirmed by the bakery.'
  ].join('\n');
}

function wireControls() {
  document.querySelectorAll('.colour-swatch').forEach((button) => {
    button.addEventListener('click', () => applyIcingColour(button.dataset.colour));
  });
  $('customIcingColour').addEventListener('input', (event) => applyIcingColour(event.target.value));
  $('cakeFlavour3d').addEventListener('change', (event) => applyFlavour(event.target.value));
  $('cakeWeight').addEventListener('change', (event) => {
    state.weight = event.target.value;
    setCakeScale();
  });
  $('cakeShape').addEventListener('change', () => {
    $('cakeShape').value = 'round';
    setStatus('Round cake is the first available 3D model. Heart and Square models are being prepared.');
  });
  [['decorPearls', 'pearls'], ['decorFlowers', 'flowers'], ['decorBerries', 'berries'], ['decorChoco', 'choco']].forEach(([id, key]) => {
    $(id).addEventListener('change', (event) => {
      state.decorations[key] = event.target.checked;
      const group = decorationGroups[key];
      if (group) group.visible = event.target.checked;
    });
  });
  $('cakeMessage3d').addEventListener('input', (event) => {
    state.message = event.target.value;
    updateCakeMessage();
  });
  $('autoRotate').addEventListener('change', (event) => { controls.autoRotate = event.target.checked; });
  $('resetView').addEventListener('click', resetCamera);

  $('downloadPreview').addEventListener('click', async () => {
    try {
      const blob = await snapshotBlob();
      if (!blob) throw new Error('Unable to create preview image');
      downloadBlob(blob, 'anuradhas-cake-design.png');
      setStatus('Your cake preview has been downloaded.');
    } catch (error) {
      setStatus('Preview download is not available in this browser. Please try again.', true);
    }
  });

  $('shareOrder').addEventListener('click', async () => {
    const name = $('customerName3d').value.trim();
    const phone = $('customerPhone3d').value.replace(/\D/g, '');
    if (!name) { setStatus('Please enter your name first.', true); $('customerName3d').focus(); return; }
    if (phone.length < 10) { setStatus('Please enter a valid 10-digit mobile number.', true); $('customerPhone3d').focus(); return; }
    try {
      const summary = buildOrderSummary();
      const blob = await snapshotBlob();
      if (!blob) throw new Error('Could not prepare cake preview');
      const file = new File([blob], 'anuradhas-cake-design.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        await navigator.share({ title: "Anuradha's Cakes – Cake Design", text: summary, files: [file] });
        setStatus('Your cake design was shared. The bakery team can review the preview and details.');
      } else {
        downloadBlob(blob, 'anuradhas-cake-design.png');
        const number = String(window.BAKERY_WHATSAPP_NUMBER || '').replace(/\D/g, '');
        const url = (number ? 'https://wa.me/' + number : 'https://wa.me/') + '?text=' + encodeURIComponent(summary);
        window.open(url, '_blank', 'noopener,noreferrer');
        setStatus('Preview downloaded and WhatsApp opened. Please attach the downloaded cake image to your message.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('Unable to share right now. Download the preview and try again.', true);
    }
  });
}

async function init() {
  try {
    createRenderer();
    wireControls();
    await loadCakeModel();
    setCakeScale();
    animate();
  } catch (error) {
    console.error('3D Cake Studio failed:', error);
    $('loadingState').hidden = true;
    $('viewerError').hidden = false;
  }
}

init();