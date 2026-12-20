import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// The camera is built around the lens axis, with the viewfinder and LCD on opposite faces.
function buildCamera(photo, render) {
  const body = new THREE.Group();
  const finish = (color, metalness = .05, roughness = .35) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const silver = finish(0xd3d7dd, .75, .27);
  const aluminum = finish(0xf8f5eb, .53, .26);
  const trim = finish(0x676e78, .8, .2);
  const enamel = finish(0x254fd1, .1, .35);
  const night = finish(0x11151f, .18, .35);
  const rubber = finish(0x222630, .25, .48);
  const orange = finish(0xff4b0e);
  const glass = finish(0x1b2548, .6, .09);
  const led = new THREE.MeshBasicMaterial({ color: 0xcaff66 });

  function add(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  }
  const box = (w, h, d, radius, ...args) =>
    add(new RoundedBoxGeometry(w, h, d, 3, radius), ...args);
  function dial(radius, depth, material, x, y, z, top = false) {
    const mesh = add(new THREE.CylinderGeometry(radius, radius, depth, 64), material, x, y, z);
    if (!top) mesh.rotation.x = Math.PI / 2;
    return mesh;
  }
  function ring(radius, thickness, material, x, y, z) {
    add(new THREE.TorusGeometry(radius, thickness, 8, 80), material, x, y, z);
  }

  box(3.84, 2.43, 1.06, .24, silver, 0, 0, 0);
  box(3.88, 1.86, 1.11, .20, enamel, 0, -.23, 0);
  box(3.89, .61, 1.12, .105, aluminum, 0, .925, 0);
  box(3.75, .18, 1.01, .09, trim, 0, -1.15, 0);
  box(.48, 1.6, .44, .17, rubber, -1.58, -.29, .50);
  for (let i = 0; i < 6; i++) box(.021, 1.27, .03, .01, night, -1.72 + i * .055, -.26, .714);

  // Recessed viewfinder, flash diffuser, indicator and top controls.
  box(.60, .40, .14, .07, night, .61, .88, .54);
  box(.45, .28, .09, .05, glass, .61, .88, .58);
  box(.78, .4, .12, .055, trim, 1.38, .88, .535);
  box(.71, .34, .08, .04, aluminum, 1.38, .88, .57);
  for (let i = 0; i < 11; i++) box(.017, .27, .025, .006, silver, 1.08 + .060 * i, .88, .61);
  dial(.1, .08, night, 1.57, .31, .55);
  dial(.055, .09, led, 1.57, .31, .565);
  dial(.32, .12, trim, -1.27, 1.23, .02, true);
  dial(.245, .13, orange, -1.27, 1.31, .02, true);
  dial(.32, .15, rubber, 1.2, 1.26, -.04, true);
  dial(.27, .04, silver, 1.2, 1.34, -.04, true);
  box(.04, .02, .15, .009, night, 1.2, 1.36, .10);
  for (const side of [-1, 1]) ring(.136, .04, trim, side * 1.95, .47, .02);

  // Stacked machined rings and knurled focus barrel.
  const cx = .12, cy = -.21;
  const lens = (radius, depth, material, z) => dial(radius, depth, material, cx, cy, z);
  lens(.99, .13, night, .58);
  lens(.95, .12, aluminum, .69);
  lens(.88, .44, rubber, .93);
  for (let i = 0; i < 72; i++) {
    const angle = i * Math.PI / 36;
    const rib = add(new THREE.BoxGeometry(.028, .047, .285), night,
      cx + Math.sin(angle) * .88, cy + Math.cos(angle) * .88, .92);
    rib.rotation.z = -angle;
  }
  ring(.87, .025, trim, cx, cy, 1.11);
  lens(.84, .12, night, 1.18);
  ring(.815, .024, silver, cx, cy, 1.24);
  ring(.69, .014, trim, cx, cy, 1.24);
  lens(.61, .04, rubber, 1.25);
  ring(.565, .04, night, cx, cy, 1.275);
  ring(.476, .024, trim, cx, cy, 1.29);
  lens(.465, .055, glass, 1.29);
  ring(.367, .02, night, cx, cy, 1.32);
  const lensGlass = add(new THREE.SphereGeometry(.35, 40, 24), glass, cx, cy, 1.317);
  lensGlass.scale.z = .31;
  add(new THREE.SphereGeometry(.076, 16, 12), aluminum, cx - .13, cy + .145, 1.405).scale.z = .18;
  add(new THREE.SphereGeometry(.04, 12, 8), silver, cx + .16, cy - .07, 1.41).scale.z = .25;

  const label = document.createElement('canvas');
  label.width = 512;
  label.height = 128;
  const paint = label.getContext('2d');
  paint.font = 'bold italic 98px Georgia';
  paint.fillStyle = '#131824';
  paint.fillText('Axel', 3, 99);
  paint.fillStyle = '#3047db';
  paint.fillRect(210, 39, 10, 61);
  paint.font = 'bold 56px monospace';
  paint.fillText('35mm', 250, 92);
  const lettering = new THREE.CanvasTexture(label);
  lettering.colorSpace = THREE.SRGBColorSpace;
  add(new THREE.PlaneGeometry(1.55, .388), new THREE.MeshBasicMaterial({map: lettering, transparent: true}), -.945, .944, .57);

  box(2.6, 1.78, .13, .09, night, .38, -.28, -.55);
  box(.48, .3, .16, .04, rubber, .68, .87, -.54);
  for (let i = 0; i < 3; i++) dial(.078, .09, night, -1.68 + .29 * i, .86, -.53);
  dial(.35, .09, night, -1.36, -.04, -.57);
  dial(.21, .09, silver, -1.36, -.04, -.60);
  dial(.13, .09, rubber, -1.36, -.04, -.63);
  for (let i = 0; i < 2; i++) box(.27, .16, .11, .05, night, -1.55 + .37 * i, -.72, -.55);
  const picture = new THREE.TextureLoader().load(photo, render);
  picture.colorSpace = THREE.SRGBColorSpace;
  add(new THREE.PlaneGeometry(1.55, 1.55), new THREE.MeshBasicMaterial({map: picture}), .38, -.28, -.62).rotation.y = Math.PI;
  return body;
}

export function createCamera(canvas, photo) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setSize(680, 544, false);
  const scene = new THREE.Scene();
  const lens = new THREE.OrthographicCamera(-2.55, 2.55, 2.04, -2.04, .1, 30);
  lens.position.z = 10;
  const room = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const reflections = generator.fromScene(room, .02, .1, 50, { size: 64 });
  scene.environment = reflections.texture;
  scene.environmentIntensity = .69;
  room.dispose();
  generator.dispose();
  const key = new THREE.DirectionalLight(0xfff5e0, 1.75);
  key.position.set(-5, 8, 4);
  const edge = new THREE.DirectionalLight(0xdde7ff, 2.1);
  edge.position.set(4, 1, -3);
  let disposed = false;
  const render = () => { if (!disposed) renderer.render(scene, lens); };
  const model = buildCamera(photo, render);
  scene.add(model, key, edge);
  return {
    draw(degrees) {
      model.rotation.set(.30, -.43 + degrees * Math.PI / 180, -.14, 'ZXY');
      render();
    },
    dispose() {
      disposed = true;
      model.traverse(item => {
        item.geometry?.dispose();
        item.material?.map?.dispose();
        item.material?.dispose();
      });
      reflections.dispose();
      renderer.dispose();
    },
  };
}
