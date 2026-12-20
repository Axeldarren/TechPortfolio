import * as T from 'three';

// Original miniature sets for the two portfolio covers. Keep the same layout on each visit.
export function createIsland(canvas, scene) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) return null;
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true, alpha: true });
  renderer.setSize(1240, 800, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const world = new T.Scene();
  const lens = new T.OrthographicCamera(-7.75, 7.75, 5, -5, .1, 60);
  lens.position.set(7, 11.2, 20);
  lens.lookAt(0, 1.45, 0);
  const set = new T.Group();
  const dusk = scene === 'lighthouse';
  const sun = new T.DirectionalLight(dusk ? 0xffc08e : 0xfff3ce, 2.6);
  sun.position.set(-7, 11, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  sun.shadow.normalBias = .024;
  world.add(set, sun, new T.HemisphereLight(dusk ? 0xffddfd : 0xfffaff, 0xadc0ed, 1.85));

  let seed = 47;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const materials = new Map();
  const white = 0xfffaf1;
  const red = 0xe33924;
  const ink = 0x1b2a43;
  function put(geometry, color, x, y, z) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, flatShading: true }));
    const mesh = new T.Mesh(geometry, materials.get(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    set.add(mesh);
    return mesh;
  }
  const block = (x,y,z,w,h,d,c) => put(new T.BoxGeometry(w,h,d),c,x,y,z);
  const round = (x,y,z,top,bottom,h,c,n=12) => put(new T.CylinderGeometry(top,bottom,h,n),c,x,y,z);
  function rock(x,y,z,w,h,d,c) {
    const mesh = put(new T.DodecahedronGeometry(1), c,x,y,z);
    mesh.scale.set(w,h,d);
    mesh.rotation.y = random() * 6;
    return mesh;
  }

  // Layered water, whitecaps and a tiny boat
  round(0,-.45,0,5.25,5.05,.6,dusk ? 0x192d62 : 0x117caa,64);
  round(0,-.10,0,5.25,5.25,.2,dusk ? 0x276698 : 0x29cddd,64);
  for (let i=0; i<100; i++) {
    const a = random()*6.28, r = 3.2+random()*1.92;
    const wave = block(Math.sin(a)*r,.015,Math.cos(a)*r,.12+random()*.42,.028,.047,i%4 ? (dusk ? 0x619acf : 0x86f4f1) : white);
    wave.rotation.y = a;
    wave.castShadow = false;
  }
  function boat(x,z) {
    round(x,.14,z,.48,.34,.22,red,8).scale.z = .5;
    round(x,.27,z,.5,.47,.08,white,8).scale.z = .5;
    round(x,.83,z,.023,.023,1.18,ink);
    const sail = new T.Shape();
    sail.moveTo(0,0); sail.lineTo(-.61,0); sail.lineTo(0,.91);
    put(new T.ExtrudeGeometry(sail,{depth:.045,bevelEnabled:false}),white,x-.04,.41,z);
    put(new T.ExtrudeGeometry(sail,{depth:.045,bevelEnabled:false}),0xffb11d,x+.04,.41,z).scale.set(-.65,.75,1);
  }
  function cloud(x,y,z,s) {
    for (let i=-1; i<=1; i++) {
      const r = s * (i === 0 ? .65 : .41);
      rock(x+i*s*.57,y+r*.45,z,r*1.15,r*.84,r,white).castShadow = false;
    }
  }
  function palm(x,z,h) {
    round(x,.34+h/2,z,.067,.13,h,0x8b492c,8);
    for (let i=0; i<8; i++) {
      const a = i * Math.PI/4;
      const leaf = put(new T.OctahedronGeometry(1), i%2 ? 0x309240 : 0x80c333,x+Math.sin(a)*.48,h+.38,z+Math.cos(a)*.48);
      leaf.scale.set(.24,.14,.66);
      leaf.rotation.set(i%2 ? .32 : -.22, a, 0,'YXZ');
    }
    rock(x,.36,z,.42,.31,.42,0x309240);
  }
  function pine(x,y,z,h) {
    round(x,y+.2,z,.06,.1,.6,0x613629);
    for (let i=0; i<3; i++) round(x,y+h*(.4+i*.19),z,0,h*(.28-i*.04),h*.6,i===0 ? 0x155453 : 0x25745e,7);
  }

  if (!dusk) {
    round(0,.15,0,3.48,3.86,.37,0xffdb89,18).scale.z = .84;
    round(-.32,.37,-.55,2.68,3.04,.25,0x93c940).scale.z = .84;
    round(-.65,1.35,-.86,1.04,2.63,2.04,0x339852,11);
    round(-.65,2.83,-.86,.53,1.08,.98,0x675456,11);
    round(-.65,3.36,-.86,.54,.53,.11,0x432d3a,11);
    round(-.65,3.43,-.86,.38,.38,.05,0xff6d19);
    for (let i=0;i<16;i++) {
      const a = i * .39;
      rock(-.58+Math.sin(a)*2,.7,-.56+Math.cos(a)*1.58,.58,.44+random()*.59,.63,i%2 ? 0x5bb52f : 0x189458);
    }
    cloud(-.5,3.73,-.87,.46); cloud(.2,4.13,-1,.64);
    palm(-2.68,.56,2.1); palm(-2.02,1.44,1.52); palm(2.17,-1.41,2.35); palm(2.74,.14,1.74);
    round(.56,1.74,1.69,.032,.048,2.86,ink);
    block(1.16,2.99,1.69,1.2,.36,.06,red);
    block(1.16,2.63,1.69,1.2,.36,.06,white);
    boat(2.18,3.38);
  } else {
    for (let i=0;i<24;i++) {
      const x = random()*5.6-2.8, z = random()*3.8-2.05;
      rock(x,.24,z,.63+random()*.43,.42+random()*.6,.8,i%3 ? 0x464d65 : 0x626783);
    }
    round(0,.56,-.42,2.26,2.74,1.18,0x46475b,10);
    round(0,1.19,-.42,2.25,2.26,.18,0x849348,10);
    pine(-1.33,1.22,-1.03,1.85); pine(-1.72,1.22,-.22,1.24); pine(1.54,1.22,-1.27,1.58);
    for (let i=0; i<5; i++) round(.52,1.59+i*.59,-.37,.83-(i+1)*.073,.83-i*.073,.596,i%2 ? red : white,18);
    round(.52,4.26,-.37,.74,.55,.2,ink,18);
    round(.52,4.76,-.37,.42,.42,.84,0xffc44f,16);
    materials.get(0xffc44f).emissive.set(0xffae16);
    for (let i=0; i<10; i++) {
      const a = i*.628;
      round(.52+.68*Math.sin(a),4.53,-.37+.68*Math.cos(a),.026,.026,.42,ink,6);
      if (i%2===0) round(.52+.42*Math.sin(a),4.76,-.37+.42*Math.cos(a),.037,.037,.84,ink,6);
    }
    put(new T.TorusGeometry(.68,.032,6,32),ink,.52,4.74,-.37).rotation.x = Math.PI/2;
    round(.52,5.31,-.37,.07,.64,.47,red,16);
    round(.52,5.68,-.37,.02,.07,.34,ink);
    block(.52,1.71,.41,.46,.81,.12,ink);
    block(.52,2.76,.29,.22,.36,.1,ink);
    block(.52,3.82,.16,.22,.32,.1,ink);
    block(-.73,1.64,.34,1.2,.8,.91,white);
    for (const side of [-1,1]) block(-.73,2.2,.34+side*.31,1.4,.12,.83,red).rotation.x=side*.58;
    block(-.76,1.64,.83,.31,.38,.05,0xffc44f);
    boat(-2.46,2.87);
  }
  cloud(-4.51,2.75,-.55,.86); cloud(3.8,3.64,-.81,1.05); cloud(4.65,2.7,.42,.43);
  for (const [x,y,z] of [[-2.4,4.33,0],[-3.17,4.64,0],[3.88,2.36,.5]]) {
    for (const side of [-1,1]) block(x+.14*side,y,z,.34,.053,.085,ink).rotation.z=side*.4;
  }
  return {
    draw(degrees) {
      set.rotation.y = degrees * Math.PI / 180;
      renderer.render(world,lens);
    },
    dispose() {
      set.children.forEach(mesh => mesh.geometry.dispose());
      materials.forEach(material => material.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
