import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client?external=react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const h = React.createElement;
const flavours = ['Chocolate','Vanilla','Butterscotch','Red velvet','Black forest','Fresh fruit','Custom flavour'];
const weights = ['0.5 kg','1 kg','1.5 kg','2 kg','3 kg','4 kg+'];
const colourOptions = [
  ['Blush pink','#f3a9bf'],['Berry red','#8b1830'],['Champagne gold','#d9b56d'],
  ['Sage green','#9fc5b1'],['Powder blue','#a9c5ec'],['Lavender','#b9a0d6'],['Ivory','#f4e8d7']
];
const decorationOptions = [
  ['pearls','✧','Gold pearls'],['flowers','✿','Floral piping'],['berries','🍓','Fresh berries'],
  ['macarons','◉','Macarons'],['sprinkles','✦','Sprinkles'],['chocolate','▰','Choco shards']
];
const fillingOptions = ['Chocolate ganache','Vanilla cream','Strawberry cream','Butterscotch crunch','Fresh fruit','Cream cheese'];
const finishOptions = ['Buttercream','Whipped cream','Chocolate ganache','Fondant finish'];
const occasionOptions = ['Birthday','Anniversary','Wedding','Baby shower','Graduation','Engagement','Just because','Other'];
const topperOptions = ['None','Happy Birthday','Happy Anniversary','Best Wishes','Congratulations','Custom topper'];

const defaults = {
  flavour:'Chocolate',weight:'1 kg',shape:'Round',tiers:'Single tier',filling:'Chocolate ganache',
  finish:'Buttercream',occasion:'Birthday',topper:'Happy Birthday',colour:'#f3a9bf',
  decorations:{pearls:true,flowers:false,berries:false,macarons:false,sprinkles:false,chocolate:false},
  message:'Happy Birthday!',shapeText:'18',name:'',phone:'',branch:'Jabalpur',date:'',notes:''
};

function cakePalette(flavour) {
  const p = {
    'Chocolate':{sponge:'#4b2b23',filling:'#3a211c',ganache:'#3b211c'},
    'Vanilla':{sponge:'#ead8b8',filling:'#fff3dc',ganache:'#754832'},
    'Butterscotch':{sponge:'#b87a3e',filling:'#f1d19a',ganache:'#70402b'},
    'Red velvet':{sponge:'#8d3540',filling:'#fff2e9',ganache:'#52242b'},
    'Black forest':{sponge:'#482823',filling:'#f5e8dc',ganache:'#3b211d'},
    'Fresh fruit':{sponge:'#efd7b3',filling:'#fff2dd',ganache:'#80513b'},
    'Custom flavour':{sponge:'#ead8b8',filling:'#fff3dc',ganache:'#754832'}
  };
  return p[flavour] || p.Vanilla;
}

function createShape(kind, r) {
  const shape = new THREE.Shape();
  if (kind === 'Round') {
    shape.absarc(0,0,r,0,Math.PI*2,false);
    return shape;
  }
  if (kind === 'Square') {
    const c = r * 0.12;
    shape.moveTo(-r+c,-r);
    shape.lineTo(r-c,-r); shape.quadraticCurveTo(r,-r,r,-r+c);
    shape.lineTo(r,r-c); shape.quadraticCurveTo(r,r,r-c,r);
    shape.lineTo(-r+c,r); shape.quadraticCurveTo(-r,r,-r,r-c);
    shape.lineTo(-r,-r+c); shape.quadraticCurveTo(-r,-r,-r+c,-r);
  } else {
    shape.moveTo(0,-r*.78);
    shape.bezierCurveTo(-r*1.18,-r*.05,-r*.98,r*.62,-r*.42,r*.78);
    shape.bezierCurveTo(-r*.18,r*.86,0,r*.66,0,r*.48);
    shape.bezierCurveTo(0,r*.66,r*.18,r*.86,r*.42,r*.78);
    shape.bezierCurveTo(r*.98,r*.62,r*1.18,-r*.05,0,-r*.78);
  }
  return shape;
}

function addTopper(root,label,topY,scale=1) {
  if(!label || label==='None') return;
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.012*scale,.018*scale,.30*scale,10),new THREE.MeshStandardMaterial({color:'#c79a56',metalness:.45,roughness:.35}));
  stem.position.set(0,topY+.14*scale,.18*scale);
  root.add(stem);
  const c=document.createElement('canvas');c.width=640;c.height=240;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#761526';ctx.beginPath();ctx.roundRect(18,18,604,204,45);ctx.fill();
  ctx.strokeStyle='#d7b16e';ctx.lineWidth=9;ctx.stroke();
  ctx.fillStyle='#fff8ed';ctx.font='600 55px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(label==='Custom topper'?'Made for you':label,320,120,550);
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const plaque=new THREE.Mesh(new THREE.PlaneGeometry(.78*scale,.29*scale),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide}));
  plaque.position.set(0,topY+.40*scale,.19*scale);
  root.add(plaque);
}

function addExtraGLBDecorations(root,opts,topY) {
  const mat=(colour,roughness=.4)=>new THREE.MeshStandardMaterial({color:colour,roughness});
  const flags=[
    ['berries',opts.decorations.berries,'#b72a43'],
    ['macarons',opts.decorations.macarons,'#d79bb4'],
    ['sprinkles',opts.decorations.sprinkles,'#d2a04b'],
    ['chocolate',opts.decorations.chocolate,'#4b241d'],
    ['flowers',opts.decorations.flowers,'#fff0df']
  ];
  flags.forEach(([kind,enabled,colour],idx)=>{
    if(!enabled) return;
    const count=kind==='sprinkles'?18:kind==='flowers'?5:5;
    for(let i=0;i<count;i++){
      const angle=(Math.PI*2*i)/count+idx*.21;
      const radius=kind==='flowers'?.55:.42;
      const x=Math.cos(angle)*radius,z=Math.sin(angle)*radius;
      let mesh;
      if(kind==='sprinkles'){
        mesh=new THREE.Mesh(new THREE.BoxGeometry(.075,.018,.018),mat(colour,.4));
        mesh.position.set(x,topY+.035,z);mesh.rotation.y=angle;
      } else if(kind==='macarons'){
        mesh=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.035,20),mat(colour,.5));
        mesh.position.set(x,topY+.04,z);
      } else if(kind==='chocolate'){
        mesh=new THREE.Mesh(new THREE.ConeGeometry(.06,.18,4),mat(colour,.32));
        mesh.position.set(x,topY+.10,z);
      } else if(kind==='berries'){
        mesh=new THREE.Mesh(new THREE.SphereGeometry(.065,14,10),new THREE.MeshPhysicalMaterial({color:colour,roughness:.28,clearcoat:.6}));
        mesh.position.set(x,topY+.05,z);
      } else {
        mesh=new THREE.Mesh(new THREE.SphereGeometry(.065,14,10),mat(colour,.48));
        mesh.scale.set(1.15,.45,.8);mesh.position.set(x,topY+.04,z);
      }
      mesh.castShadow=true;root.add(mesh);
    }
  });
}

function makeMessageTexture(message) {
  const c = document.createElement('canvas'); c.width=1024; c.height=256;
  const ctx=c.getContext('2d');
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle='rgba(255,250,242,.92)';
  ctx.beginPath(); ctx.roundRect(25,32,974,190,48); ctx.fill();
  ctx.strokeStyle='rgba(118,21,38,.18)'; ctx.lineWidth=4; ctx.stroke();
  ctx.fillStyle='#761526'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.font='600 86px Georgia, serif';
  const text=(message||'Made with love').slice(0,26);
  ctx.fillText(text,512,128,900);
  const texture=new THREE.CanvasTexture(c); texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}

function HomeCakeStudio() {
  const [options,setOptions] = useState(defaults);
  const [autoRotate,setAutoRotate] = useState(true);
  const [viewerStatus,setViewerStatus] = useState('Loading your 3D cake...');
  const [shareStatus,setShareStatus] = useState('');
  const canvasRef = useRef(null);
  const apiRef = useRef(null);

  const change = (key,value) => setOptions(prev=>({...prev,[key]:value}));
  const changeDecoration = (key,value) => setOptions(prev=>({...prev,decorations:{...prev.decorations,[key]:value}}));

  useEffect(() => {
    const canvas=canvasRef.current;
    if(!canvas) return;
    let renderer,scene,camera,controls,raf,baseModel=null,activeCake=null,resizeObserver,disposed=false;
    const modelParts=['01','02','03','04'];

    const makeMaterial = (colour,roughness=.62,metalness=0) =>
      new THREE.MeshStandardMaterial({color:colour,roughness,metalness});

    function addProceduralTier(root,shapeName,radius,height,base,opts) {
      const shape=createShape(shapeName,radius);
      const bodyGeo=new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.045,bevelThickness:.035,curveSegments:48});
      bodyGeo.rotateX(-Math.PI/2);
      const body=new THREE.Mesh(bodyGeo,makeMaterial(cakePalette(opts.flavour).sponge,.86));
      body.position.y=base; body.castShadow=true; body.receiveShadow=true; root.add(body);

      const topShape=createShape(shapeName,radius*1.008);
      const topGeo=new THREE.ShapeGeometry(topShape,48); topGeo.rotateX(-Math.PI/2);
      const icingColour=opts.finish==='Chocolate ganache'?cakePalette(opts.flavour).ganache:
        opts.finish==='Whipped cream'?'#fff8f1':opts.colour;
      const top=new THREE.Mesh(topGeo,makeMaterial(icingColour,.48));
      top.position.y=base+height+.018; top.castShadow=true; root.add(top);

      const borderPoints=shape.getPoints(80).map(p=>new THREE.Vector3(p.x,base+height+.035,-p.y));
      const curve=new THREE.CatmullRomCurve3([...borderPoints,borderPoints[0]]);
      const border=new THREE.Mesh(new THREE.TubeGeometry(curve,120,.036,8,true),makeMaterial(icingColour,.42));
      border.castShadow=true; root.add(border);

      const fillingGeo=new THREE.ExtrudeGeometry(createShape(shapeName,radius*.99),{depth:.065,bevelEnabled:false,curveSegments:40});
      fillingGeo.rotateX(-Math.PI/2);
      const fillingPalette={ 'Chocolate ganache':'#4a241d','Vanilla cream':'#fff0d7','Strawberry cream':'#efb5c2','Butterscotch crunch':'#c68b45','Fresh fruit':'#f1d5a2','Cream cheese':'#fff4e8'};
      const filling=new THREE.Mesh(fillingGeo,makeMaterial(fillingPalette[opts.filling]||'#fff0d7',.7));
      filling.position.y=base+height*.42; filling.scale.set(.995,1,.06); root.add(filling);

      const points=shape.getPoints(36);
      const pearlMat=makeMaterial('#d4a34f',.25,.65);
      if(opts.decorations.pearls) {
        points.filter((_,i)=>i%2===0).forEach(p=>{
          const pearl=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),pearlMat);
          pearl.position.set(p.x,base+height+.06,-p.y); pearl.castShadow=true; root.add(pearl);
        });
      }
      const decorationList=[
        ['flowers',opts.decorations.flowers,'#fff0df'],
        ['berries',opts.decorations.berries,'#b82a42'],
        ['macarons',opts.decorations.macarons,'#d59ab0'],
        ['sprinkles',opts.decorations.sprinkles,'#d5a14f'],
        ['chocolate',opts.decorations.chocolate,'#4a211b']
      ];
      decorationList.forEach(([kind,enabled,colour],index)=>{
        if(!enabled) return;
        const count=kind==='flowers'?5:kind==='berries'?5:kind==='macarons'?4:kind==='sprinkles'?24:5;
        for(let i=0;i<count;i++){
          const angle=(Math.PI*2*i)/count+index*.23;
          const rr=kind==='flowers'?.52:kind==='macarons'?.36:.42;
          const x=Math.cos(angle)*radius*rr,z=Math.sin(angle)*radius*rr;
          let mesh;
          if(kind==='sprinkles'){
            mesh=new THREE.Mesh(new THREE.BoxGeometry(.09,.018,.018),makeMaterial(colour,.4));
            mesh.position.set(x,base+height+.07,z); mesh.rotation.y=angle;
          } else if(kind==='macarons'){
            mesh=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.045,24),makeMaterial(colour,.55));
            mesh.rotation.x=Math.PI/2; mesh.position.set(x,base+height+.07,z);
          } else if(kind==='chocolate'){
            mesh=new THREE.Mesh(new THREE.ConeGeometry(.07,.20,4),makeMaterial(colour,.32));
            mesh.position.set(x,base+height+.13,z);
          } else if(kind==='berries'){
            mesh=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),new THREE.MeshPhysicalMaterial({color:colour,roughness:.28,clearcoat:.6}));
            mesh.scale.set(.8,.8,1.1); mesh.position.set(x,base+height+.08,z);
          } else {
            mesh=new THREE.Mesh(new THREE.SphereGeometry(.075,14,10),makeMaterial(colour,.5));
            mesh.scale.set(1.2,.45,.8); mesh.position.set(x,base+height+.07,z);
          }
          mesh.castShadow=true; root.add(mesh);
        }
      });
      return base+height;
    }

    function makeProceduralCake(opts) {
      const root=new THREE.Group();
      const tierCount=opts.tiers.startsWith('3')?3:opts.tiers.startsWith('2')?2:1;
      const factors=tierCount===3?[1,.72,.51]:tierCount===2?[1,.72]:[1];
      const heights=tierCount===3?[.76,.64,.54]:tierCount===2?[.82,.66]:[1.0];
      let base=.12,top=base;
      factors.forEach((factor,i)=>{
        top=addProceduralTier(root,opts.shape==='Number / Letter'?'Round':opts.shape,1.0*factor,heights[i],base,opts);
        base=top-.015;
      });
      const boardShape=opts.shape==='Number / Letter'?'Round':opts.shape;
      const boardGeo=new THREE.ExtrudeGeometry(createShape(boardShape,1.14),{depth:.10,bevelEnabled:true,bevelSegments:2,bevelSize:.025,bevelThickness:.02,curveSegments:48});
      boardGeo.rotateX(-Math.PI/2);
      const board=new THREE.Mesh(boardGeo,makeMaterial('#c79a56',.3,.3));
      board.position.y=.025; board.castShadow=true; board.receiveShadow=true; root.add(board);

      const label=opts.shape==='Number / Letter'?(opts.shapeText||'18'):opts.message;
      if(label) {
        const texture=makeMessageTexture(label);
        const plaque=new THREE.Mesh(new THREE.PlaneGeometry(.88,.22),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
        plaque.rotation.x=-Math.PI/2;
        plaque.position.set(0,top+.045,0);
        root.add(plaque);
      }
      addTopper(root,opts.topper,top,.9);
      return root;
    }

    function cloneGLBModel(opts) {
      const root=new THREE.Group();
      const count=opts.tiers.startsWith('3')?3:opts.tiers.startsWith('2')?2:1;
      const scaleByWeight={'0.5 kg':.84,'1 kg':1,'1.5 kg':1.06,'2 kg':1.12,'3 kg':1.18,'4 kg+':1.22};
      const flavour=cakePalette(opts.flavour);
      const icing=opts.finish==='Chocolate ganache'?flavour.ganache:opts.finish==='Whipped cream'?'#fff8f1':opts.colour;
      const baseBounds=new THREE.Box3().setFromObject(baseModel);
      const height=Math.max(.9,baseBounds.max.z-baseBounds.min.z);
      const factors=count===3?[1,.72,.52]:count===2?[1,.72]:[1];
      let offset=0, topY=0;
      factors.forEach((factor,index)=>{
        const clone=baseModel.clone(true);
        clone.traverse(obj=>{
          if(!obj.isMesh) return;
          obj.geometry = obj.geometry.clone();
          if(Array.isArray(obj.material)) obj.material=obj.material.map(m=>m.clone());
          else if(obj.material) obj.material=obj.material.clone();
          const materials=Array.isArray(obj.material)?obj.material:[obj.material];
          const name=(obj.name||'').toLowerCase();
          materials.forEach(mat=>{
            if(!mat.color) return;
            if(name.includes('buttercream')||name.includes('icing')||name.includes('rosette')||name.includes('piped')) mat.color.set(icing);
            if(name.includes('sponge')) mat.color.set(flavour.sponge);
            if(name.includes('filling')) mat.color.set(flavour.filling);
          });
          if(name.includes('pearl')&&!opts.decorations.pearls) obj.visible=false;
          if((name.includes('rosette')||name.includes('flower'))&&!opts.decorations.flowers) obj.visible=false;
          if(name.includes('chocolate')&&!opts.decorations.chocolate&&name.includes('detail')) obj.visible=false;
        });
        const tierWrap=new THREE.Group();
        tierWrap.rotation.x=-Math.PI/2;
        tierWrap.scale.setScalar(factor);
        tierWrap.position.y=offset;
        tierWrap.add(clone);
        root.add(tierWrap);
        topY=offset+height*factor;
        offset+=height*factor*.78;
      });
      if(opts.message) {
        const lastFactor=factors[factors.length-1];
        const texture=makeMessageTexture(opts.shape==='Number / Letter'?(opts.shapeText||'18'):opts.message);
        const plaque=new THREE.Mesh(new THREE.PlaneGeometry(.82*lastFactor,.20*lastFactor),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
        plaque.rotation.x=-Math.PI/2; plaque.position.set(0,topY+.015,0); root.add(plaque);
      }
      addExtraGLBDecorations(root,opts,topY+.015);
      addTopper(root,opts.topper,topY+.02,.85);
      root.scale.setScalar(scaleByWeight[opts.weight]||1);
      return root;
    }

    async function loadGLB() {
      const chunks=await Promise.all(modelParts.map(async n=>{
        const response=await fetch('assets/round-model-part-'+n+'.b64',{cache:'force-cache'});
        if(!response.ok) throw new Error('Cake model asset missing');
        return response.text();
      }));
      if(!('DecompressionStream' in window)) throw new Error('Compressed model decompression unavailable');
      const binary=atob(chunks.join('').replace(/\s/g,''));
      const bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      const buffer=await new Response(stream).arrayBuffer();
      const loader=new GLTFLoader();
      return await new Promise((resolve,reject)=>loader.parse(buffer,'',gltf=>resolve(gltf.scene),reject));
    }

    function resize() {
      if(!renderer||!camera) return;
      const rect=canvas.getBoundingClientRect();
      const width=Math.max(1,rect.width),height=Math.max(1,rect.height);
      renderer.setSize(width,height,false);
      camera.aspect=width/height;
      camera.updateProjectionMatrix();
    }

    function updateModel(opts) {
      if(!scene) return;
      if(activeCake) {
        scene.remove(activeCake);
        activeCake.traverse(obj=>{
          if(obj.isMesh) {
            obj.geometry?.dispose();
            const materials=Array.isArray(obj.material)?obj.material:[obj.material];
            materials.forEach(m=>{if(m){m.map?.dispose();m.dispose();}});
          }
        });
      }
      activeCake = baseModel && opts.shape==='Round'
        ? cloneGLBModel(opts)
        : makeProceduralCake(opts);
      const weightScale={'0.5 kg':.84,'1 kg':1,'1.5 kg':1.06,'2 kg':1.12,'3 kg':1.18,'4 kg+':1.22}[opts.weight]||1;
      activeCake.scale.setScalar(weightScale);
      scene.add(activeCake);
      controls.target.set(0,opts.tiers.startsWith('3')?1.05:.72,0);
      controls.update();
    }

    try {
      renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
      renderer.outputColorSpace=THREE.SRGBColorSpace;
      renderer.toneMapping=THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.08;
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      scene=new THREE.Scene();
      scene.background=new THREE.Color('#f8e9e4');
      camera=new THREE.PerspectiveCamera(36,1,.1,80);
      camera.position.set(3.55,2.65,4.1);
      controls=new OrbitControls(camera,renderer.domElement);
      controls.enableDamping=true; controls.dampingFactor=.06;
      controls.minDistance=2.8; controls.maxDistance=7.4;
      controls.minPolarAngle=.28; controls.maxPolarAngle=Math.PI/2-.04;
      controls.autoRotate=true; controls.autoRotateSpeed=1.15;
      scene.add(new THREE.HemisphereLight('#fff8ed','#80626a',2.0));
      const key=new THREE.DirectionalLight('#fff3df',3.2);
      key.position.set(4,7,5); key.castShadow=true; key.shadow.mapSize.set(1024,1024); scene.add(key);
      const fill=new THREE.DirectionalLight('#f3cdd7',1.15); fill.position.set(-4,3,-3); scene.add(fill);
      const floor=new THREE.Mesh(new THREE.CircleGeometry(2.4,80),new THREE.MeshStandardMaterial({color:'#f6e4dc',roughness:.9}));
      floor.rotation.x=-Math.PI/2; floor.position.y=-.005; floor.receiveShadow=true; scene.add(floor);
      resizeObserver=new ResizeObserver(resize); resizeObserver.observe(canvas.parentElement);
      resize();
      try { baseModel=await loadGLB(); setViewerStatus(''); }
      catch(err) { console.warn('Round cake GLB unavailable; using 3D generated preview.',err); setViewerStatus('3D preview ready'); }
      if(disposed) return;
      apiRef.current={update:updateModel,controls,reset:()=>{
        camera.position.set(3.55,2.65,4.1); controls.target.set(0,.72,0); controls.update();
      }};
      updateModel(defaults);
      raf=renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
    } catch(err) {
      console.error('Homepage 3D cake viewer error:',err);
      setViewerStatus('3D preview is unavailable in this browser. Your order options are still available.');
      const root=canvas.closest('.cake-stage'); root?.classList.add('cake-3d-error');
    }

    return ()=>{
      disposed=true;
      resizeObserver?.disconnect();
      renderer?.setAnimationLoop(null);
      controls?.dispose();
      if(activeCake) {
        activeCake.traverse(obj=>{
          if(obj.isMesh){obj.geometry?.dispose();const ms=Array.isArray(obj.material)?obj.material:[obj.material];ms.forEach(m=>m?.dispose());}
        });
      }
      renderer?.dispose();
      apiRef.current=null;
    };
  },[]);

  useEffect(()=>{
    apiRef.current?.update(options);
  },[options]);

  useEffect(()=>{
    if(apiRef.current?.controls) apiRef.current.controls.autoRotate=autoRotate;
  },[autoRotate]);

  function resetCamera() { apiRef.current?.reset?.(); }

  function orderSummary() {
    const decor=decorationOptions.filter(([key])=>options.decorations[key]).map(([, ,label])=>label);
    return [
      "Hello Anuradha's Cakes! I'd like to enquire about my custom cake.",
      '',
      'Shape: '+options.shape+(options.shape==='Number / Letter'?' ('+options.shapeText+')':''),
      'Weight: '+options.weight,
      'Sponge: '+options.flavour,
      'Tiers: '+options.tiers,
      'Filling: '+options.filling,
      'Finish: '+options.finish,
      'Occasion: '+options.occasion,
      'Topper: '+options.topper,
      'Icing colour: '+options.colour,
      'Decorations: '+(decor.length?decor.join(', '):'None'),
      'Cake message: '+(options.message||'No message'),
      '',
      'Name: '+options.name,
      'Phone: '+options.phone,
      'Branch: '+options.branch,
      'Required date: '+(options.date||'To be discussed'),
      'Notes: '+(options.notes||'None'),
      '',
      'Please confirm final design, availability and price.'
    ].join('\n');
  }

  async function downloadDesign() {
    const canvas=canvasRef.current;
    if(!canvas) return;
    try {
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png',.95));
      if(!blob) throw new Error('Preview unavailable');
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='anuradhas-custom-cake.png';a.click();URL.revokeObjectURL(url);
      setShareStatus('Your cake preview has been downloaded.');
    } catch(err) { setShareStatus('Could not download the preview. Please try again.'); }
  }

  async function shareDesign() {
    const phone=options.phone.replace(/\D/g,'');
    if(!options.name.trim()) { setShareStatus('Please enter your name.'); return; }
    if(phone.length<10) { setShareStatus('Please enter a valid 10-digit mobile number.'); return; }
    const canvas=canvasRef.current;
    try {
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png',.95));
      if(!blob) throw new Error('Preview unavailable');
      const file=new File([blob],'anuradhas-custom-cake.png',{type:'image/png'});
      const summary=orderSummary();
      if(navigator.canShare?.({files:[file]})&&navigator.share) {
        await navigator.share({title:"Anuradha's Cakes - Cake Design",text:summary,files:[file]});
        setShareStatus('Design and order details shared successfully.');
      } else {
        const a=document.createElement('a'),url=URL.createObjectURL(blob);
        a.href=url;a.download=file.name;a.click();URL.revokeObjectURL(url);
        const number=String(window.BAKERY_WHATSAPP_NUMBER||'').replace(/\D/g,'');
        window.open((number?'https://wa.me/'+number:'https://wa.me/')+'?text='+encodeURIComponent(summary),'_blank','noopener,noreferrer');
        setShareStatus('Preview downloaded. Attach the PNG image in WhatsApp.');
      }
    } catch(err) {
      if(err.name!=='AbortError') setShareStatus('Sharing failed. Please download the preview and try WhatsApp.');
    }
  }

  const selectField=(label,key,values)=>h('label',{className:'react-field'},label,
    h('select',{value:options[key],onChange:e=>change(key,e.target.value)},values.map(v=>h('option',{key:v,value:v},v))));
  const textField=(label,key,props={})=>h('label',{className:'react-field'},label,
    h('input',{value:options[key],onChange:e=>change(key,e.target.value),...props}));
  const sectionTitle=(number,kicker,title,desc)=>h('div',{className:'react-step-title'},
    h('span',{className:'react-step-number'},number),
    h('div',null,h('small',null,kicker),h('h3',null,title),desc?h('p',null,desc):null));

  return h('div',{className:'react-cake-studio'},
    h('div',{className:'react-studio-form'},
      h('section',{className:'react-step'},
        sectionTitle('01','THE FOUNDATION','Choose your cake','Start with the flavour, size and shape.'),
        h('div',{className:'react-fields-grid'},
          selectField('Flavour','flavour',flavours),
          selectField('Weight','weight',weights),
          selectField('Shape','shape',['Round','Heart','Square','Number / Letter']),
          selectField('Layers','tiers',['Single tier','2 tiers','3 tiers'])
        ),
        options.shape==='Number / Letter'?textField('Number or letter','shapeText',{maxLength:2}):null
      ),
      h('section',{className:'react-step'},
        sectionTitle('02','THE FLAVOUR STORY','Pick the inside','Choose filling and finishing style.'),
        h('div',{className:'react-fields-grid'},
          selectField('Filling','filling',fillingOptions),
          selectField('Frosting finish','finish',finishOptions),
          selectField('Celebration','occasion',occasionOptions),
          selectField('Cake topper','topper',topperOptions)
        )
      ),
      h('section',{className:'react-step'},
        sectionTitle('03','THE FINISHING TOUCH','Make it yours','Choose icing colour and decorations.'),
        h('div',{className:'react-field-label'} ,'Icing colour'),
        h('div',{className:'react-colour-swatches'},
          colourOptions.map(([label,hex])=>h('button',{key:hex,type:'button',title:label,'aria-label':label,className:'react-swatch'+(options.colour.toLowerCase()===hex.toLowerCase()?' is-active':''),style:{'--swatch':hex},onClick:()=>change('colour',hex)})),
          h('label',{className:'react-custom-colour',title:'Custom icing colour'},'＋',h('input',{type:'color',value:options.colour,onChange:e=>change('colour',e.target.value),'aria-label':'Choose custom icing colour'}))
        ),
        h('div',{className:'react-field-label'},'Decorations'),
        h('div',{className:'react-decor-grid'},decorationOptions.map(([key,icon,label])=>
          h('label',{key,className:'react-decor-option'+(options.decorations[key]?' selected':'')},
            h('input',{type:'checkbox',checked:options.decorations[key],onChange:e=>changeDecoration(key,e.target.checked)}),
            h('span',{className:'react-decor-icon'},icon),h('span',null,label)
          )
        )),
        textField('Message on the cake','message',{maxLength:32,placeholder:'For example: Happy Birthday!'})
      ),
      h('section',{className:'react-step react-last-step'},
        sectionTitle('04','MAKE IT HAPPEN','Order details','Tell the bakery team how to reach you.'),
        h('div',{className:'react-fields-grid'},
          textField('Your name','name',{placeholder:'Your name',autoComplete:'name'}),
          textField('Phone number','phone',{type:'tel',inputMode:'numeric',placeholder:'10-digit mobile number',autoComplete:'tel'}),
          selectField('Preferred branch','branch',['Jabalpur','Indore']),
          textField('Required date','date',{type:'date',min:new Date().toISOString().slice(0,10)})
        ),
        h('label',{className:'react-field react-notes'},'Anything else we should know?',
          h('textarea',{rows:3,value:options.notes,onChange:e=>change('notes',e.target.value),placeholder:'Theme, reference photo, delivery area, dietary requirements...'}))
      ),
      h('div',{className:'react-order-actions'},
        h('button',{type:'button',className:'react-order-primary',onClick:shareDesign},'Share design & order ↗'),
        h('button',{type:'button',className:'react-order-secondary',onClick:downloadDesign},'Save cake image ↓')
      ),
      h('p',{className:'react-share-status','aria-live':'polite'},shareStatus||'Preview is a design guide. Our team will confirm the final look, availability and price.')
    ),
    h('aside',{className:'react-preview-card'},
      h('div',{className:'react-preview-head'},
        h('div',null,h('small',null,'YOUR PERSONAL CAKE STUDIO'),h('strong',null,'Live 3D design preview')),
        h('div',{className:'react-preview-head-actions'},
          h('span',{className:'react-live-badge'},h('i',null),'360° VIEW'),
          h('button',{type:'button',className:'react-design-reset',onClick:()=>setOptions({...defaults,decorations:{...defaults.decorations}})},'↺ Reset design')
        )
      ),
      h('div',{className:'react-preview-stage'},
        h('canvas',{ref:canvasRef,className:'react-cake-canvas','aria-label':'Interactive 3D cake preview'}),
        viewerStatus?h('div',{className:'react-viewer-status'},h('span',{className:'react-loader'}),viewerStatus):null,
        h('div',{className:'react-view-hint'},'↔ Drag to rotate · Scroll or pinch to zoom'),
        h('button',{type:'button',className:'react-reset-view',onClick:resetCamera},'↺ Reset view')
      ),
      h('div',{className:'react-preview-under'},
        h('label',{className:'react-rotate-toggle'},h('input',{type:'checkbox',checked:autoRotate,onChange:e=>setAutoRotate(e.target.checked)}),h('span',null,'Auto rotate')),
        h('span',null,options.flavour+' · '+options.weight),
        h('strong',null,options.shape+' · '+options.tiers)
      ),
      h('div',{className:'react-spec-summary'},
        h('span',null,'FILLING: '+options.filling),
        h('span',null,'FINISH: '+options.finish),
        h('span',null,'OCCASION: '+options.occasion)
      ),
      h('p',{className:'react-price-note'},'Price confirmed by the bakery after reviewing your design.')
    )
  );
}

const mount=document.getElementById('reactCakeCustomizerRoot');
if(mount) createRoot(mount).render(React.createElement(HomeCakeStudio));
