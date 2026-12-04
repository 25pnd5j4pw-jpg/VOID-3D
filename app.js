import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const products = [
  { id: "V-01", name: "Signal / 01", nameAr: "سيغنال / ٠١", price: 420, color: "#d8d8d4", colorName: "Arctic", colorAr: "أبيض جليدي", colors: ["#d8d8d4", "#25272a", "#76817d"], mark: "NO SIGNAL", desc: "Heavyweight organic cotton. Quietly defiant.", descAr: "قطن عضوي ثقيل. حضور هادئ لا يُساوم.", fabric: "280 GSM ORGANIC COTTON · MADE TO OUTLAST", fabricAr: "قطن عضوي ٢٨٠ غ/م² · صُنع ليدوم", graphic: "NO\nSIGNAL" },
  { id: "V-02", name: "Afterimage / 02", nameAr: "آفترإيمج / ٠٢", price: 460, color: "#25272a", colorName: "Obsidian", colorAr: "أسود سبج", colors: ["#25272a", "#deded8", "#9aa7ad"], mark: "AFTERIMAGE", desc: "A familiar shape from an unfamiliar future.", descAr: "قصة مألوفة من مستقبل لم نره بعد.", fabric: "300 GSM RECYCLED COTTON · GARMENT DYED", fabricAr: "قطن معاد تدويره ٣٠٠ غ/م² · مصبوغ بعد الخياطة", graphic: "AFTER\nIMAGE" },
  { id: "V-03", name: "Null State / 03", nameAr: "نُل ستيت / ٠٣", price: 390, color: "#7d8983", colorName: "Mineral", colorAr: "معدني", colors: ["#7d8983", "#d8d8d4", "#202126"], mark: "NULL STATE", desc: "An essential, reduced to its purest form.", descAr: "قطعة أساسية اختُزلت إلى أنقى أشكالها.", fabric: "260 GSM RESPONSIBLE COTTON · SOFT HAND", fabricAr: "قطن مسؤول ٢٦٠ غ/م² · ملمس ناعم", graphic: "NULL\nSTATE" },
  { id: "V-04", name: "Future Archive / 04", nameAr: "فيوتشر آركايف / ٠٤", price: 480, color: "#c5bdad", colorName: "Dust", colorAr: "غبار", colors: ["#c5bdad", "#25272a", "#d8d8d4"], mark: "ARCHIVE 2070", desc: "Found in the future. Made for right now.", descAr: "عُثر عليها في المستقبل. صُنعت للحظة الراهنة.", fabric: "290 GSM COMBED COTTON · ARCHIVE PRINT", fabricAr: "قطن ممشط ٢٩٠ غ/م² · طباعة أرشيفية", graphic: "ARCHIVE\n2070" },
  { id: "V-05", name: "Nocturne / 05", nameAr: "نوكتورن / ٠٥", price: 440, color: "#444b57", colorName: "Nocturne", colorAr: "ليل", colors: ["#444b57", "#d8d8d4", "#202126"], mark: "STAY UNKNOWN", desc: "Cut for the hours between what was and what is.", descAr: "قَصّة للساعات الفاصلة بين ما كان وما سيكون.", fabric: "280 GSM ORGANIC COTTON · NIGHT REFLECTIVE", fabricAr: "قطن عضوي ٢٨٠ غ/م² · تفاصيل عاكسة", graphic: "STAY\nUNKNOWN" },
  { id: "V-06", name: "Human Error / 06", nameAr: "هيومن إيرور / ٠٦", price: 520, color: "#d2d0c8", colorName: "Bone", colorAr: "عظمي", colors: ["#d2d0c8", "#25272a", "#a9b39a"], mark: "HUMAN ERROR", desc: "A reminder that imperfection is the point.", descAr: "تذكير بأن عدم الكمال هو الفكرة.", fabric: "320 GSM PREMIUM COTTON · STRUCTURED FIT", fabricAr: "قطن فاخر ٣٢٠ غ/م² · قَصّة متماسكة", graphic: "HUMAN\nERROR" }
];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const strings = {
  en: {
    nav_collection: "Collection", nav_story: "Manifesto", tour: "Start tour", bag: "Bag", scene_label: "THE VOID SHOWROOM",
    scroll: "SCROLL TO EXPLORE", hero_eyebrow: "COLLECTION 001 — 2070", hero_sub: "A new uniform for the unknown.<br>Engineered for those who move ahead.",
    explore: "Explore the collection", story_eyebrow: "DESIGNED BEYOND NOW", story_text: "We make considered essentials for the world that comes next. Elevated materials. Uncompromising silhouettes. Nothing superfluous.",
    collection_eyebrow: "DROP 01 — LIMITED RELEASE", collection_title: "THE FIRST<br>TRANSMISSION.", collection_note: "Six pieces. One direction.",
    disclaimer: "Concept store — no real purchases or payments.", back_top: "Back to top ↑", product_detail: "PRODUCT / 3D VIEW",
    rotate_hint: "DRAG TO ROTATE · SCROLL TO ZOOM", inspect: "INSPECT THE FORM", drop: "DROP 01", color: "COLOR", size: "SIZE", quantity: "QUANTITY",
    add_bag: "Add to bag", view_back: "View back", your_selection: "YOUR SELECTION", subtotal: "Subtotal",
    shipping_note: "Shipping and taxes calculated at checkout.", checkout: "Continue to checkout", demo_note: "DEMO ONLY · NO PAYMENT TAKEN",
    saved: "SAVED FOR LATER", favorites: "Favorites", fallback: "Your browser cannot display the 3D showroom. You can still explore the collection below.",
    demo_checkout: "DEMO CHECKOUT", checkout_title: "You're in the future.", checkout_text: "This is a design concept. No payment or personal information is collected.",
    continue_exploring: "Continue exploring", empty_bag: "Your bag is waiting for its first future essential.", empty_favorites: "No saved pieces yet. Find something that feels like you.",
    added: "Added to your bag", removed: "Removed from your bag", saved_to_fav: "Saved to favorites", removed_fav: "Removed from favorites",
    choose_size: "Choose a size to continue.", tour_done: "Showroom tour complete", flip_front: "View front", remove: "Remove", color_names: ["Arctic", "Obsidian", "Mineral"],
    tour_stop: "Stop tour", try_again: "Please try again.", mock_card: "This checkout is a preview only."
  },
  ar: {
    nav_collection: "التشكيلة", nav_story: "حكايتنا", tour: "ابدأ الجولة", bag: "الحقيبة", scene_label: "معرض ڤويد",
    scroll: "مرّر للاستكشاف", hero_eyebrow: "التشكيلة ٠٠١ — ٢٠٧٠", hero_sub: "زيّ جديد للمجهول.<br>صُمّم لمن يسبقون الزمن.",
    explore: "اكتشف التشكيلة", story_eyebrow: "تصميم يتجاوز الحاضر", story_text: "نصنع أساسيات مدروسة لعالم قادم. خامات راقية. قصّات واثقة. لا شيء زائد عن الحاجة.",
    collection_eyebrow: "الإصدار ٠١ — إصدار محدود", collection_title: "الإشارة<br>الأولى.", collection_note: "ست قطع. اتجاه واحد.",
    disclaimer: "متجر تجريبي — لا توجد مشتريات أو مدفوعات حقيقية.", back_top: "العودة للأعلى ↑", product_detail: "المنتج / عرض ثلاثي الأبعاد",
    rotate_hint: "اسحب للتدوير · مرّر للتكبير", inspect: "استكشف التصميم", drop: "الإصدار ٠١", color: "اللون", size: "المقاس", quantity: "الكمية",
    add_bag: "أضف إلى الحقيبة", view_back: "عرض الخلف", your_selection: "اختياراتك", subtotal: "المجموع",
    shipping_note: "تُحسب تكاليف الشحن والضرائب عند إتمام الطلب.", checkout: "تابع إلى إتمام الطلب", demo_note: "تجريبي فقط · لا توجد مدفوعات",
    saved: "محفوظة لاحقاً", favorites: "المفضلة", fallback: "متصفحك لا يدعم عرض المعرض ثلاثي الأبعاد. يمكنك استكشاف التشكيلة أدناه.",
    demo_checkout: "إتمام طلب تجريبي", checkout_title: "أنت في المستقبل.", checkout_text: "هذا مفهوم تصميمي. لا يتم جمع أي معلومات شخصية أو مالية.",
    continue_exploring: "تابع الاستكشاف", empty_bag: "حقيبتك بانتظار أول قطعة من المستقبل.", empty_favorites: "لا توجد قطع محفوظة بعد. اختر ما يشبهك.",
    added: "أُضيفت القطعة إلى حقيبتك", removed: "أُزيلت القطعة من حقيبتك", saved_to_fav: "أُضيفت إلى المفضلة", removed_fav: "أُزيلت من المفضلة",
    choose_size: "اختر المقاس للمتابعة.", tour_done: "اكتملت جولة المعرض", flip_front: "عرض الأمام", remove: "إزالة", color_names: ["جليدي", "أسود سبج", "معدني"],
    tour_stop: "إيقاف الجولة", try_again: "يرجى المحاولة مجدداً.", mock_card: "هذه معاينة تجريبية فقط."
  }
};

const $ = (selector) => document.querySelector(selector);
const canvas = $("#showroom");
let language = localStorage.getItem("void-language") || "en";
let cart = load("void-cart", []);
let favorites = load("void-favorites", []);
let renderer, scene, camera, rackGroup, ambient, keyLight, clock, garmentTemplate, garmentColorTexture;
let modelGroups = [];
let selected = null, selectedSize = "M", selectedColor = 0, quantity = 1, showingBack = false;
let viewerOpen = false, tourActive = false, tourStart = 0, toastTimer;
let currentProgress = 0, targetProgress = 0, mouse = new THREE.Vector2(), raycaster = new THREE.Raycaster();
let pointerDown = null, cameraTarget = new THREE.Vector3(0, 1.8, 0), cameraHome = new THREE.Vector3(0, 2.2, 10);
const collidable = [], hotspotButtons = [];

function load(key, fallback) {
  try { const data = JSON.parse(localStorage.getItem(key)); return Array.isArray(data) ? data : fallback; }
  catch { return fallback; }
}
function saveState() {
  localStorage.setItem("void-cart", JSON.stringify(cart));
  localStorage.setItem("void-favorites", JSON.stringify(favorites));
}
function t(key) { return strings[language][key] || strings.en[key] || key; }
function money(value) { return `AED ${Number(value).toLocaleString(language === "ar" ? "ar-AE" : "en-US")}`; }
function localized(product, key) { return language === "ar" ? product[`${key}Ar`] : product[key]; }

function setLanguage(next) {
  language = next;
  localStorage.setItem("void-language", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  $("#language-button").textContent = language === "ar" ? "EN" : "AR";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = t(node.dataset.i18n);
    if (value.includes("<br>")) node.innerHTML = value;
    else node.textContent = value;
  });
  if (selected) renderProductDetails();
  renderCollection();
  renderCart();
  renderFavorites();
  $("#tour-button span:last-child").textContent = tourActive ? t("tour_stop") : t("tour");
}

function initScene() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile(), alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.4 : 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  } catch (error) {
    console.warn("VOID showroom could not initialize WebGL:", error);
    $("#webgl-fallback").hidden = false;
    return false;
  }
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#08090b");
  scene.fog = new THREE.FogExp2("#08090b", 0.032);
  camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
  camera.position.copy(cameraHome);
  camera.lookAt(cameraTarget);
  clock = new THREE.Clock();

  ambient = new THREE.HemisphereLight("#bac6d5", "#171719", 1.35);
  scene.add(ambient);
  keyLight = new THREE.DirectionalLight("#f4f3ea", 3.8);
  keyLight.position.set(-2.5, 7, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(isMobile() ? 1024 : 2048, isMobile() ? 1024 : 2048);
  keyLight.shadow.camera.left = -9; keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 8; keyLight.shadow.camera.bottom = -6;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);
  const rim = new THREE.SpotLight("#c9dcff", 120, 25, Math.PI / 5, 0.5, 1.3);
  rim.position.set(1, 7, -3); rim.target.position.set(0, 2, 0); scene.add(rim, rim.target);
  const neon = new THREE.PointLight("#d6ff3f", 28, 12, 2);
  neon.position.set(-4, 1.8, 2); scene.add(neon);
  buildEnvironment();
  buildRack();
  window.addEventListener("resize", resize);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  $("#viewer-interaction").addEventListener("pointerdown", onViewerPointerDown);
  $("#viewer-interaction").addEventListener("pointermove", onViewerPointerMove);
  $("#viewer-interaction").addEventListener("pointerup", onViewerPointerUp);
  $("#viewer-interaction").addEventListener("pointercancel", onViewerPointerUp);
  $("#viewer-interaction").addEventListener("wheel", onCanvasWheel, { passive: false });
  renderer.setAnimationLoop(animate);
  const loader = new GLTFLoader();
  loader.load(new URL("./tshirt_01.glb", import.meta.url).href, (gltf) => {
    try {
      garmentTemplate = prepareGarmentTemplate(gltf.scene);
      buildProductGarments();
      renderProductThumbnails();
    } catch (error) {
      showGarmentLoadError(error);
    }
  }, undefined, showGarmentLoadError);
  return true;
}
function showGarmentLoadError(error) {
    console.error("Could not load the local VOID garment model:", error);
    const message = language === "ar"
      ? "تعذر تحميل مجسم الملابس المحلي tshirt_01.glb. تحقق من وجود الملف وإتاحته عبر خادم الموقع."
      : "Could not load the local tshirt_01.glb garment model. Check that the file is available to the site server.";
    $("#webgl-fallback").querySelector("[data-i18n='fallback']").textContent = message;
    $("#webgl-fallback").hidden = false;
}
function isMobile() { return window.matchMedia("(max-width: 700px)").matches; }
function resize() {
  if (!renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.fov = isMobile() ? 49 : 42;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.4 : 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
function buildEnvironment() {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: "#111316", roughness: 0.32, metalness: 0.45 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.12; floor.receiveShadow = true; scene.add(floor);
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(28, 12), new THREE.MeshStandardMaterial({ color: "#101215", roughness: 0.7, metalness: 0.25 }));
  backWall.position.set(0, 4, -5); scene.add(backWall);
  const floorMat = new THREE.MeshStandardMaterial({ color: "#a6acaf", metalness: 0.86, roughness: 0.18 });
  const lineMat = new THREE.MeshStandardMaterial({ color: "#555b61", metalness: 0.75, roughness: 0.25 });
  for (let x = -12; x <= 12; x += 2) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 35), lineMat);
    line.position.set(x, -0.105, -4); scene.add(line);
  }
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.3, 0.16, 96), new THREE.MeshStandardMaterial({ color: "#1d2022", metalness: .8, roughness: .23 }));
  platform.position.set(0.5, 0, -0.2); platform.receiveShadow = true; platform.castShadow = true; scene.add(platform);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(5.04, .018, 6, 160), new THREE.MeshBasicMaterial({ color: "#d6ff3f" }));
  ring.rotation.x = Math.PI / 2; ring.position.set(.5, .091, -.2); scene.add(ring);
  const backRing = ring.clone(); backRing.geometry = new THREE.TorusGeometry(5.27, .009, 5, 160); backRing.material = floorMat; backRing.position.y = .082; scene.add(backRing);
  for (let i = 0; i < 5; i++) {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 5.6, 12), new THREE.MeshStandardMaterial({ color: i % 2 ? "#24282d" : "#c0c4c6", metalness: .9, roughness: .25 }));
    tube.position.set(-6.3 + i * 3.15, 2.7 + (i % 2) * .2, -4.4); scene.add(tube);
  }
  for (let i = 0; i < 9; i++) {
    const light = new THREE.SpotLight(i % 2 ? "#c4d2ec" : "#f4efd8", 65, 20, Math.PI / 7, .7, 1.5);
    light.position.set(-7 + i * 1.8, 7, 2); light.target.position.set(-5 + i * 1.3, 1.6, -2);
    scene.add(light, light.target);
  }
  // Subtle floating dust makes the stage read as a space rather than a flat backdrop.
  const dustGeometry = new THREE.BufferGeometry();
  const dustPositions = new Float32Array(180 * 3);
  for (let i = 0; i < dustPositions.length; i += 3) {
    dustPositions[i] = (Math.random() - .5) * 18;
    dustPositions[i + 1] = Math.random() * 6;
    dustPositions[i + 2] = (Math.random() - .5) * 18;
  }
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  scene.add(new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: "#d8ded8", size: .018, transparent: true, opacity: .48 })));
}

function prepareGarmentTemplate(source) {
  source.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(source);
  const size = bounds.getSize(new THREE.Vector3());
  if (size.y <= 0 || !Number.isFinite(size.y)) throw new Error("The GLB garment has invalid dimensions.");
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 2.1 / size.y;
  const template = new THREE.Group();
  const model = source.clone(true);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  template.add(model);
  return template;
}
function createGarmentColorTexture(source) {
  const image = source.image;
  if (!image || !image.width || !image.height) throw new Error("The garment model is missing its fabric texture.");
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = image.width;
  textureCanvas.height = image.height;
  const context = textureCanvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, textureCanvas.width, textureCanvas.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const luminance = pixels.data[i] * .2126 + pixels.data[i + 1] * .7152 + pixels.data[i + 2] * .0722;
    pixels.data[i] = luminance;
    pixels.data[i + 1] = luminance;
    pixels.data[i + 2] = luminance;
  }
  context.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = source.colorSpace;
  texture.wrapS = source.wrapS;
  texture.wrapT = source.wrapT;
  texture.magFilter = source.magFilter;
  texture.minFilter = source.minFilter;
  texture.generateMipmaps = source.generateMipmaps;
  texture.flipY = source.flipY;
  texture.channel = source.channel;
  texture.offset.copy(source.offset);
  texture.repeat.copy(source.repeat);
  texture.center.copy(source.center);
  texture.rotation = source.rotation;
  texture.needsUpdate = true;
  return texture;
}
function createShirtFromModel(product, colorIndex = 0) {
  if (!garmentTemplate) throw new Error("The local GLB garment model has not loaded.");
  const group = new THREE.Group();
  const garment = garmentTemplate.clone(true);
  const garmentMaterials = [];
  garment.traverse((part) => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.receiveShadow = true;
    const cloneMaterial = (material) => {
      const copy = material.clone();
      if (copy.map) {
        garmentColorTexture ||= createGarmentColorTexture(copy.map);
        copy.map = garmentColorTexture;
      }
      copy.color.set(product.colors[colorIndex % product.colors.length]);
      copy.roughness = .86;
      copy.metalness = .04;
      garmentMaterials.push(copy);
      return copy;
    };
    part.material = Array.isArray(part.material) ? part.material.map(cloneMaterial) : cloneMaterial(part.material);
    part.userData.isGarment = true;
  });
  group.add(garment);
  group.userData = { productId: product.id, baseColorIndex: colorIndex, garmentMaterials };
  return group;
}
function createHanger() {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: "#a8adb0", metalness: .94, roughness: .2 });
  const woodCanvas = document.createElement("canvas");
  woodCanvas.width = 256; woodCanvas.height = 64;
  const woodContext = woodCanvas.getContext("2d");
  woodContext.fillStyle = "#79583a"; woodContext.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 110; i++) {
    const y = Math.random() * 64;
    woodContext.strokeStyle = `rgba(${85 + Math.random() * 70},${48 + Math.random() * 45},${25 + Math.random() * 28},${Math.random() * .28})`;
    woodContext.lineWidth = Math.random() * 2 + .3;
    woodContext.beginPath(); woodContext.moveTo(0, y); woodContext.bezierCurveTo(70, y - 8, 170, y + 8, 256, y); woodContext.stroke();
  }
  const woodTexture = new THREE.CanvasTexture(woodCanvas);
  woodTexture.colorSpace = THREE.SRGBColorSpace;
  const wood = new THREE.MeshStandardMaterial({ color: "#c1935b", map: woodTexture, roughness: .38, metalness: .02 });
  const shoulders = new THREE.Shape();
  shoulders.moveTo(-.68, -.045); shoulders.quadraticCurveTo(-.7, -.1, -.62, -.09);
  shoulders.lineTo(-.04, .18); shoulders.quadraticCurveTo(0, .2, .04, .18);
  shoulders.lineTo(.62, -.09); shoulders.quadraticCurveTo(.7, -.1, .68, -.045);
  shoulders.lineTo(.06, .23); shoulders.quadraticCurveTo(0, .25, -.06, .23); shoulders.closePath();
  const shoulderMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shoulders, { depth: .075, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 3 }), wood);
  shoulderMesh.position.z = -.04; shoulderMesh.castShadow = true; shoulderMesh.receiveShadow = true; group.add(shoulderMesh);
  const line = (points, radius = .012) => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, radius, 8, false), metal); mesh.castShadow = true; group.add(mesh);
  };
  line([[0, .27, 0], [0, .48, 0], [.07, .56, 0], [.13, .52, 0], [.12, .46, 0]], .009);
  return group;
}
function buildRack() {
  rackGroup = new THREE.Group(); scene.add(rackGroup);
  const chrome = new THREE.MeshStandardMaterial({ color: "#b4b8ba", metalness: .94, roughness: .2 });
  function pipe(a, b, radius = .035) {
    const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b), direction = end.clone().sub(start);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 20), chrome);
    mesh.position.copy(start).add(end).multiplyScalar(.5); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    mesh.castShadow = true; mesh.receiveShadow = true; rackGroup.add(mesh);
  }
  pipe([-5.3, 3.25, 0], [5.3, 3.25, 0], .052);
  pipe([-5.3, 3.22, 0], [-5.3, .1, 0], .05); pipe([5.3, 3.22, 0], [5.3, .1, 0], .05);
  pipe([-5.3, .1, 0], [5.3, .1, 0], .05);
  pipe([-5.3, .12, -.36], [-5.3, .12, .36], .035); pipe([5.3, .12, -.36], [5.3, .12, .36], .035);
  const topGlow = new THREE.Mesh(new THREE.BoxGeometry(11, .018, .03), new THREE.MeshBasicMaterial({ color: "#d6ff3f" }));
  topGlow.position.set(0, 3.3, .05); rackGroup.add(topGlow);
}
function buildProductGarments() {
  for (let i = 0; i < 6; i++) {
    const product = products[i];
    const group = createShirtFromModel(product, 0);
    group.position.set(-4.3 + i * 1.72, 2.38, .08);
    group.rotation.y = (i - 2.5) * -.025;
    group.userData.homePosition = group.position.clone();
    group.userData.homeRotation = group.rotation.clone();
    group.userData.phase = i * .8;
    group.userData.slot = i;
    const hanger = createHanger();
    hanger.position.set(group.position.x, group.position.y + 1.18, group.position.z);
    hanger.rotation.copy(group.rotation);
    group.userData.hanger = hanger;
    rackGroup.add(hanger);
    const hitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(.92, 12, 12),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })
    );
    hitTarget.position.set(0, 0, 0);
    hitTarget.userData.isGarment = true;
    group.add(hitTarget);
    rackGroup.add(group);
    modelGroups.push(group);
    group.traverse((part) => { if (part.userData.isGarment) collidable.push(part); });
  }
}

function renderProductThumbnails() {
  const thumbnailWidth = 288, thumbnailHeight = 336;
  const target = new THREE.WebGLRenderTarget(thumbnailWidth, thumbnailHeight, { depthBuffer: true });
  target.texture.colorSpace = THREE.SRGBColorSpace;
  const previewScene = new THREE.Scene();
  previewScene.background = new THREE.Color("#151719");
  previewScene.add(new THREE.HemisphereLight("#e3e7ed", "#303238", 2));
  const light = new THREE.DirectionalLight("#fff9eb", 3.1);
  light.position.set(-2.5, 3.5, 4);
  previewScene.add(light);
  const previewCamera = new THREE.PerspectiveCamera(36, thumbnailWidth / thumbnailHeight, .1, 10);
  previewCamera.position.set(0, .02, 3.8);
  previewCamera.lookAt(0, -.02, 0);
  const pixels = new Uint8Array(thumbnailWidth * thumbnailHeight * 4);
  const imageCanvas = document.createElement("canvas");
  imageCanvas.width = thumbnailWidth; imageCanvas.height = thumbnailHeight;
  const context = imageCanvas.getContext("2d");
  const imageData = context.createImageData(thumbnailWidth, thumbnailHeight);
  const previousTarget = renderer.getRenderTarget();
  const previousColor = renderer.getClearColor(new THREE.Color());
  const previousAlpha = renderer.getClearAlpha();

  products.forEach((product) => {
    product.thumbnails = product.colors.map((color, colorIndex) => {
      const garment = createShirtFromModel(product, colorIndex);
      garment.position.set(0, 0, 0);
      garment.rotation.set(0, 0, 0);
      previewScene.add(garment);
      renderer.setRenderTarget(target);
      renderer.render(previewScene, previewCamera);
      renderer.readRenderTargetPixels(target, 0, 0, thumbnailWidth, thumbnailHeight, pixels);
      for (let y = 0; y < thumbnailHeight; y++) {
        const source = (thumbnailHeight - 1 - y) * thumbnailWidth * 4;
        imageData.data.set(pixels.subarray(source, source + thumbnailWidth * 4), y * thumbnailWidth * 4);
      }
      context.putImageData(imageData, 0, 0);
      const thumbnail = imageCanvas.toDataURL("image/png");
      garment.traverse((part) => {
        if (!part.isMesh) return;
        if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
        else part.material.dispose();
      });
      previewScene.remove(garment);
      return thumbnail;
    });
  });
  renderer.setRenderTarget(previousTarget);
  renderer.setClearColor(previousColor, previousAlpha);
  target.dispose();
  document.querySelectorAll("[data-product-thumbnail]").forEach((image) => {
    const product = products.find((item) => item.id === image.dataset.productThumbnail);
    if (product) image.src = product.thumbnails[0];
  });
  renderCart();
  renderFavorites();
}

function getGarmentAt(event) {
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const hit = raycaster.intersectObjects(collidable, false).find((intersection) => {
    let node = intersection.object;
    while (node && !node.userData.productId) node = node.parent;
    return node && !node.userData.returning ? node : false;
  });
  if (!hit) return null;
  let node = hit.object;
  while (node && !node.userData.productId) node = node.parent;
  return node || null;
}

function onPointerMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  if (!viewerOpen) canvas.style.cursor = getGarmentAt(event) ? "pointer" : "";
}
function onPointerDown(event) {
  if (viewerOpen || event.button > 0) return;
  const hit = getGarmentAt(event);
  if (hit) pointerDown = { x: event.clientX, y: event.clientY, id: event.pointerId, productId: hit.userData.productId };
}
function onPointerUp(event) {
  if (!pointerDown || pointerDown.id !== event.pointerId) return;
  const down = pointerDown;
  pointerDown = null;
  if (Math.hypot(event.clientX - down.x, event.clientY - down.y) < 9) openProduct(down.productId);
}
function onViewerPointerDown(event) {
  if (!viewerOpen || !selected || event.target.closest(".product-panel, button")) return;
  pointerDown = { x: event.clientX, y: event.clientY, id: event.pointerId };
  $("#viewer-interaction").setPointerCapture(event.pointerId);
}
function onViewerPointerMove(event) {
  if (!viewerOpen || !selected || !pointerDown || pointerDown.id !== event.pointerId) return;
  const dx = event.clientX - pointerDown.x, dy = event.clientY - pointerDown.y;
  selected.rotation.y += dx * .009;
  selected.rotation.x = THREE.MathUtils.clamp(selected.rotation.x + dy * .004, -.35, .35);
  pointerDown.x = event.clientX;
  pointerDown.y = event.clientY;
}
function onViewerPointerUp(event) {
  if (pointerDown && pointerDown.id === event.pointerId) pointerDown = null;
}
function onCanvasWheel(event) {
  if (!viewerOpen || !selected) return;
  if (event.target.closest(".product-panel")) return;
  event.preventDefault();
  selected.scale.multiplyScalar(event.deltaY > 0 ? .94 : 1.06);
  const min = isMobile() ? .8 : 2.1, max = isMobile() ? 3.5 : 4;
  selected.scale.setScalar(THREE.MathUtils.clamp(selected.scale.x, min, max));
}
function animate() {
  if (!renderer) return;
  const delta = Math.min(clock.getDelta(), .05);
  const elapsed = clock.elapsedTime;
  if (tourActive) {
    const duration = 18000, phase = ((elapsed * 1000 - tourStart) % duration) / duration;
    targetProgress = phase < .5 ? phase * 1.2 : .6 - (phase - .5) * 1.2;
  }
  currentProgress += (targetProgress - currentProgress) * .045;
  const path = cameraPath(currentProgress);
  if (!viewerOpen) {
    camera.position.lerp(path.position, .055);
    cameraTarget.lerp(path.target, .055);
    camera.lookAt(cameraTarget);
  }
  modelGroups.forEach((group) => {
    if (group === selected && viewerOpen) {
      if (!pointerDown) group.rotation.y += delta * .42;
      return;
    }
    if (group.userData.returning) {
      group.position.lerp(group.userData.homePosition, .075);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, group.userData.homeRotation.x, .075);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, group.userData.homeRotation.y, .075);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, group.userData.homeRotation.z, .075);
      group.scale.lerp(new THREE.Vector3(1, 1, 1), .075);
      if (group.position.distanceToSquared(group.userData.homePosition) < .0004 && group.scale.distanceToSquared(new THREE.Vector3(1, 1, 1)) < .0004) {
        group.position.copy(group.userData.homePosition);
        group.rotation.copy(group.userData.homeRotation);
        group.scale.setScalar(1);
        group.userData.returning = false;
      }
      return;
    }
    const phase = group.userData.phase;
    group.rotation.z = Math.sin(elapsed * .8 + phase) * .023 + mouse.x * .015;
    group.rotation.x = Math.sin(elapsed * .63 + phase) * .013;
    group.position.y = group.userData.homePosition.y + Math.sin(elapsed * 1.1 + phase) * .025 + mouse.y * .022;
  });
  if (selected && viewerOpen) {
    selected.position.lerp(new THREE.Vector3(0, isMobile() ? 2 : 1.9, 3.05), .055);
    const viewerScale = isMobile() ? 1 : 2.3;
    selected.scale.lerp(new THREE.Vector3(viewerScale, viewerScale, viewerScale), .05);
    selected.rotation.z = THREE.MathUtils.lerp(selected.rotation.z, 0, .04);
    camera.position.lerp(new THREE.Vector3(0, isMobile() ? 1.3 : 2.15, 8.6), .05);
    cameraTarget.lerp(new THREE.Vector3(0, isMobile() ? 1.05 : 1.85, 0), .05);
    camera.lookAt(cameraTarget);
  }
  updateHotspots();
  renderer.render(scene, camera);
}
function cameraPath(progress) {
  const points = [
    { p: 0, pos: new THREE.Vector3(0, 2.2, 10.3), target: new THREE.Vector3(0, 1.95, 0) },
    { p: .34, pos: new THREE.Vector3(1.7, 2.1, 7.3), target: new THREE.Vector3(1.0, 1.9, -.6) },
    { p: .68, pos: new THREE.Vector3(-1.7, 2.3, 7.8), target: new THREE.Vector3(-.6, 1.8, 0) },
    { p: 1, pos: new THREE.Vector3(0, 2.05, 9.6), target: new THREE.Vector3(0, 1.75, 0) }
  ];
  let a = points[0], b = points[1];
  for (let i = 0; i < points.length - 1; i++) if (progress >= points[i].p && progress <= points[i + 1].p) { a = points[i]; b = points[i + 1]; break; }
  const f = THREE.MathUtils.smoothstep(progress, a.p, b.p);
  return { position: a.pos.clone().lerp(b.pos, f), target: a.target.clone().lerp(b.target, f) };
}
function updateHotspots() {
  const container = $("#object-hotspots");
  if (!container) return;
  const rect = canvas.getBoundingClientRect();
  if (viewerOpen || currentProgress > .17) {
    hotspotButtons.forEach((button) => { button.hidden = true; });
    return;
  }
  modelGroups.forEach((group, i) => {
    const point = group.position.clone().add(new THREE.Vector3(0, .1, .2)).project(camera);
    let button = hotspotButtons[i];
    if (point.z > 1 || point.z < -1) {
      if (button) button.hidden = true;
      return;
    }
    const x = (point.x * .5 + .5) * rect.width, y = (-point.y * .5 + .5) * rect.height;
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      if (button) button.hidden = true;
      return;
    }
    if (!button) {
      button = document.createElement("button");
      button.className = "hotspot";
      button.textContent = String(i + 1).padStart(2, "0");
      button.setAttribute("aria-label", `View ${products[i].name}`);
      button.addEventListener("click", () => openProduct(products[i].id));
      hotspotButtons[i] = button;
      container.append(button);
    }
    button.hidden = false;
    button.style.left = `${x}px`; button.style.top = `${y}px`;
  });
}

function renderCollection() {
  const grid = $("#product-grid");
  if (!grid) return;
  grid.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card"; card.tabIndex = 0;
    card.style.setProperty("--shirt", product.color);
    card.innerHTML = `<span class="card-index">${product.id} / 06</span><button class="card-fav ${favorites.includes(product.id) ? "active" : ""}" aria-label="Toggle favorite">${favorites.includes(product.id) ? "♥" : "♡"}</button><div class="card-preview"><img data-product-thumbnail="${product.id}" src="${product.thumbnails ? product.thumbnails[0] : ""}" alt="${localized(product, "name")} 3D model"></div><span class="card-price">${money(product.price)}</span><div class="card-name"><strong>${localized(product, "name")}</strong><span>${product.colorName.toUpperCase()} · 280 GSM</span></div><span class="card-swatch"></span>`;
    card.querySelector(".card-fav").addEventListener("click", (event) => { event.stopPropagation(); toggleFavorite(product.id); });
    card.addEventListener("click", () => openProduct(product.id));
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProduct(product.id); } });
    grid.append(card);
  });
}

function openProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  selected = modelGroups.find((group) => group.userData.productId === id);
  if (!selected || selected.userData.returning) return;
  selectedColor = selected.userData.baseColorIndex || 0;
  selectedSize = "M"; quantity = 1; showingBack = false;
  viewerOpen = true;
  $("#viewer").classList.add("open"); $("#viewer").setAttribute("aria-hidden", "false");
  $("#scroll-hint").style.opacity = "0";
  renderProductDetails();
}
function renderProductDetails() {
  if (!selected) return;
  const product = products.find((item) => item.id === selected.userData.productId);
  $("#detail-code").textContent = product.id;
  $("#detail-name").textContent = localized(product, "name");
  $("#detail-price").textContent = money(product.price);
  $("#detail-description").textContent = localized(product, "desc");
  $("#fabric-note").textContent = localized(product, "fabric");
  $("#quantity-value").textContent = quantity;
  $("#detail-favorite").classList.toggle("active", favorites.includes(product.id));
  $("#detail-favorite").textContent = favorites.includes(product.id) ? "♥" : "♡";
  const colorOptions = $("#color-options");
  colorOptions.replaceChildren();
  product.colors.forEach((color, i) => {
    const option = document.createElement("button"); option.className = `color-option ${i === selectedColor ? "selected" : ""}`;
    option.style.backgroundColor = color; option.setAttribute("aria-label", `${product.colorName} color ${i + 1}`);
    option.addEventListener("click", () => changeShirtColor(i)); colorOptions.append(option);
  });
  const sizeOptions = $("#size-options"); sizeOptions.replaceChildren();
  sizes.forEach((size) => {
    const button = document.createElement("button"); button.className = `size-button ${size === selectedSize ? "selected" : ""}`;
    button.textContent = size; button.addEventListener("click", () => {
      selectedSize = size; sizeOptions.querySelectorAll("button").forEach((el) => el.classList.toggle("selected", el === button));
    }); sizeOptions.append(button);
  });
  $("#flip-shirt span").textContent = showingBack ? t("flip_front") : t("view_back");
}
function changeShirtColor(index) {
  if (!selected) return;
  const product = products.find((item) => item.id === selected.userData.productId);
  selectedColor = index;
  selected.userData.baseColorIndex = index;
  selected.userData.garmentMaterials.forEach((material) => material.color.set(product.colors[index]));
  const thumbnail = product.thumbnails && product.thumbnails[index];
  const cardImage = document.querySelector(`[data-product-thumbnail="${product.id}"]`);
  if (thumbnail && cardImage) cardImage.src = thumbnail;
  renderProductDetails();
}
function closeViewer() {
  if (!selected) return;
  viewerOpen = false;
  $("#viewer").classList.remove("open"); $("#viewer").setAttribute("aria-hidden", "true");
  $("#scroll-hint").style.opacity = currentProgress < .12 ? "1" : "0";
  selected.userData.returning = true;
  pointerDown = null;
  selected = null;
}
function addToCart() {
  if (!selected) return;
  if (!selectedSize) { showToast(t("choose_size")); return; }
  const productId = selected.userData.productId;
  const entry = cart.find((item) => item.productId === productId && item.size === selectedSize && item.colorIndex === selectedColor);
  if (entry) entry.quantity += quantity;
  else cart.push({ productId, size: selectedSize, colorIndex: selectedColor, quantity });
  saveState(); renderCart(); showToast(t("added"));
}
function toggleFavorite(id) {
  const adding = !favorites.includes(id);
  favorites = adding ? [...favorites, id] : favorites.filter((item) => item !== id);
  saveState(); renderCollection(); renderFavorites();
  if (selected && selected.userData.productId === id) renderProductDetails();
  showToast(t(adding ? "saved_to_fav" : "removed_fav"));
}
function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  $("#cart-count").textContent = count;
  $("#drawer-count").textContent = `(${count})`;
  const container = $("#cart-items"); container.replaceChildren();
  if (!cart.length) {
    const empty = document.createElement("p"); empty.className = "empty-state"; empty.textContent = t("empty_bag"); container.append(empty);
  } else {
    cart.forEach((item, index) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return;
      const row = document.createElement("div"); row.className = "cart-item";
      row.innerHTML = `<div class="mini-shirt"><img src="${product.thumbnails ? product.thumbnails[item.colorIndex] : ""}" alt="" /></div><div><h3>${localized(product, "name")}</h3><p>${item.size} · ${item.quantity} × ${money(product.price)}</p><button class="remove-item">${t("remove")}</button></div><strong>${money(product.price * item.quantity)}</strong>`;
      row.querySelector(".remove-item").addEventListener("click", () => { cart.splice(index, 1); saveState(); renderCart(); showToast(t("removed")); });
      container.append(row);
    });
  }
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId); return total + (product ? product.price * item.quantity : 0);
  }, 0);
  $("#subtotal-value").textContent = money(subtotal);
}
function renderFavorites() {
  $("#favorite-count").textContent = favorites.length;
  const container = $("#favorite-items"); container.replaceChildren();
  if (!favorites.length) {
    const empty = document.createElement("p"); empty.className = "empty-state"; empty.textContent = t("empty_favorites"); container.append(empty); return;
  }
  favorites.forEach((id) => {
    const product = products.find((item) => item.id === id); if (!product) return;
    const row = document.createElement("div"); row.className = "cart-item";
    row.innerHTML = `<div class="mini-shirt"><img src="${product.thumbnails ? product.thumbnails[0] : ""}" alt="" /></div><div><h3>${localized(product, "name")}</h3><p>${money(product.price)}</p><button class="remove-item">${t("remove")}</button></div><button class="favorite-toggle active" aria-label="Remove favorite">♥</button>`;
    row.addEventListener("click", (event) => { if (event.target.closest(".favorite-toggle") || event.target.closest(".remove-item")) { toggleFavorite(id); return; } closeDrawers(); openProduct(id); });
    container.append(row);
  });
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}
function openDrawer(id) {
  closeDrawers();
  $(`#${id}`).classList.add("open"); $(`#${id}`).setAttribute("aria-hidden", "false");
  $("#drawer-scrim").classList.add("open"); document.body.classList.add("drawer-open");
}
function closeDrawers() {
  document.querySelectorAll(".drawer").forEach((drawer) => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); });
  $("#drawer-scrim").classList.remove("open"); document.body.classList.remove("drawer-open");
}
function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  targetProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const storyProgress = THREE.MathUtils.clamp(
    (window.scrollY - window.innerHeight * .55) / (window.innerHeight * .38),
    0,
    1
  );
  const heroFade = THREE.MathUtils.clamp(
    1 - (window.scrollY - window.innerHeight * .15) / (window.innerHeight * .35),
    0,
    1
  );
  $("#progress-bar").style.width = `${Math.max(0, Math.min(1, targetProgress)) * 100}%`;
  $("#hero-copy").style.opacity = String(heroFade);
  $("#hero-copy").style.transform = `translateY(${Math.min(window.scrollY * .06, 36)}px)`;
  $(".story-content").style.opacity = String(storyProgress);
  $(".story-content").style.transform = `translateY(${(1 - storyProgress) * 18}px)`;
  $("#scroll-hint").style.opacity = targetProgress < .08 ? "1" : "0";
  const label = targetProgress < .34 ? "01" : targetProgress < .68 ? "02" : "03";
  $(".label-index").textContent = label;
}
function startTour() {
  tourActive = !tourActive;
  $("#tour-button span:last-child").textContent = tourActive ? t("tour_stop") : t("tour");
  if (tourActive) { tourStart = clock.getElapsedTime() * 1000; showToast(t("tour")); }
  else showToast(t("tour_done"));
}
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch((error) => console.warn("Fullscreen request failed:", error));
  else document.exitFullscreen?.();
}
function setupEvents() {
  window.addEventListener("scroll", updateScroll, { passive: true });
  $("#language-button").addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
  $("#tour-button").addEventListener("click", startTour);
  $("#fullscreen-button").addEventListener("click", toggleFullscreen);
  $("#favorite-open").addEventListener("click", () => openDrawer("favorites-drawer"));
  $("#cart-open").addEventListener("click", () => { renderCart(); openDrawer("cart-drawer"); });
  $("#drawer-scrim").addEventListener("click", closeDrawers);
  document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", closeDrawers));
  $("#viewer-close").addEventListener("click", closeViewer);
  $("#add-to-bag").addEventListener("click", addToCart);
  $("#detail-favorite").addEventListener("click", () => { if (selected) toggleFavorite(selected.userData.productId); });
  $("#quantity-minus").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); $("#quantity-value").textContent = quantity; });
  $("#quantity-plus").addEventListener("click", () => { quantity = Math.min(10, quantity + 1); $("#quantity-value").textContent = quantity; });
  $("#flip-shirt").addEventListener("click", () => {
    if (!selected) return;
    showingBack = !showingBack;
    selected.rotation.y += Math.PI;
    $("#flip-shirt span").textContent = showingBack ? t("flip_front") : t("view_back");
  });
  $("#checkout-button").addEventListener("click", () => {
    if (!cart.length) { showToast(t("empty_bag")); return; }
    $("#checkout-modal").classList.add("open"); $("#checkout-modal").setAttribute("aria-hidden", "false");
  });
  const closeCheckout = () => { $("#checkout-modal").classList.remove("open"); $("#checkout-modal").setAttribute("aria-hidden", "true"); };
  $("#checkout-close").addEventListener("click", closeCheckout);
  $("#checkout-done").addEventListener("click", closeCheckout);
  $("#checkout-modal").addEventListener("click", (event) => { if (event.target.id === "checkout-modal") closeCheckout(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { closeViewer(); closeDrawers(); $("#checkout-modal").classList.remove("open"); }
  });
}

renderCollection();
renderCart();
renderFavorites();
setLanguage(language);
setupEvents();
if (initScene()) {
  updateScroll();
  window.addEventListener("load", updateScroll, { once: true });
}
