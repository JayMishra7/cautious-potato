// Lightweight procedural Mumbai street-life dressing for the compact night circuit.
export function addMumbaiStreetKit({THREE,scene,trackLength,frameAt}) {
  const group=new THREE.Group(); group.name="Mumbai street life kit"; scene.add(group);
  const mat=(color,roughness=.8,metalness=0,emissive=0x000000,intensity=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness,emissive,emissiveIntensity:intensity});
  const concrete=mat("#555b63"), dark=mat("#171d25"), metal=mat("#8995a5",.35,.65), shutter=mat("#77808a",.7,.25), warm=mat("#e4ad62",.35,.1,0xe4ad62,.55), teal=mat("#237c79",.5,.1), red=mat("#a84237",.55), yellow=mat("#d4a84f",.55), glass=mat("#20394a",.25,.2), tyre=mat("#090b0e",.95);
  const box=(parent,w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
  const cylinder=(parent,r1,r2,h,m,x,y,z,segments=10)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;};
  function sign(parent,labelColor,lightColor){box(parent,4,.72,.16,dark,0,3.25,.88);box(parent,3.78,.5,.05,labelColor,0,3.25,.98);box(parent,3.45,.08,.04,lightColor,0,3.25,1.02);}
  function shop(){const g=new THREE.Group();box(g,5,3.4,3,concrete,0,1.7,0);box(g,4.3,1.55,.12,shutter,0,.85,1.56);box(g,5.5,.18,3.4,teal,0,3.48,0);sign(g,yellow,warm);box(g,5.8,.12,3.7,dark,0,3.62,0);return g;}
  function chaiStall(){const g=new THREE.Group();box(g,2.6,1.35,1.7,teal,0,.68,0);box(g,2.9,.12,1.9,yellow,0,1.42,0);for(const x of [-1,1])box(g,.08,.9,.08,dark,x,.48,.7);box(g,1.8,.55,.06,dark,0,1.05,.9);box(g,1.5,.08,.04,warm,0,1.08,.95);cylinder(g,.17,.17,.38,metal,0,1.72,.35);return g;}
  function auto(){const g=new THREE.Group();const body=box(g,1.5,1.05,2.1,yellow,0,.72,0);box(g,1.38,.72,.08,dark,0,1.55,-.12);box(g,1.28,.55,.08,glass,0,1.5,.8);for(const x of [-.68,.68]){const w=new THREE.Mesh(new THREE.TorusGeometry(.28,.1,8,14),tyre);w.rotation.y=Math.PI/2;w.position.set(x,.3,-.55);g.add(w);}box(g,.1,.48,.08,dark,0,1.55,.92);return g;}
  function taxi(){const g=new THREE.Group();box(g,1.8,.65,3.2,black,0,.68,0);box(g,1.55,.62,1.65,black,0,1.28,-.12);box(g,1.5,.13,.2,yellow,0,1.65,-.12);for(const x of [-.78,.78])for(const z of [-1,1]){const w=new THREE.Mesh(new THREE.TorusGeometry(.28,.1,8,14),tyre);w.rotation.y=Math.PI/2;w.position.set(x,.3,z);g.add(w);}return g;}
  const black=dark;
  function cone(){const g=new THREE.Group();cylinder(g,.28,.3,.12,dark,0,.06,0);const c=new THREE.Mesh(new THREE.ConeGeometry(.18,.62,12),red);c.position.y=.43;g.add(c);box(g,.25,.08,.03,line,0,.48,.17);return g;}
  const line=mat("#eee7d9");
  function busStop(){const g=new THREE.Group();cylinder(g,.055,.07,2.6,metal,-1,1.3,0);cylinder(g,.055,.07,2.6,metal,1,1.3,0);box(g,2.35,.12,1.1,teal,0,2.65,0);box(g,2.05,1.35,.06,glass,0,1.72,.42);box(g,2.5,.45,.12,yellow,0,3.05,0);box(g,1.8,.1,.65,metal,0,.75,0);box(g,1.9,.08,.7,metal,0,.3,0);return g;}
  function streetLamp(){const g=new THREE.Group();cylinder(g,.07,.1,7.2,concrete,0,3.6,0);box(g,1.35,.12,.13,metal,.58,7.05,0);box(g,.52,.14,.35,warm,1.08,6.98,0);const glow=new THREE.PointLight(0xe9bd7c,2.2,24,2);glow.position.set(1.05,6.8,0);g.add(glow);return g;}
  function utilityPole(){const g=new THREE.Group();cylinder(g,.09,.13,8,concrete,0,4,0);box(g,2.2,.12,.12,metal,0,7.2,0);for(const x of [-.8,0,.8])cylinder(g,.045,.045,.45,dark,x,7.45,0);return g;}
  const place=(obj,d,side,offset=13,rotation=0)=>{const f=frameAt((d%trackLength)/trackLength),p=f.p.clone().addScaledVector(f.side,side*offset);obj.position.set(p.x,0,p.z);obj.rotation.y=Math.atan2(f.tangent.x,f.tangent.z)+(side<0?Math.PI:0)+rotation;group.add(obj);};
  const count=Math.max(12,Math.floor(trackLength/38));
  for(let i=0;i<count;i++){
    const d=i*trackLength/count,side=i%2?1:-1;
    if(i%4===0){place(shop(),d,side,18);place(chaiStall(),d+trackLength/count*.45,-side,13);}
    else if(i%4===1){place(auto(),d,side,12);place(busStop(),d+trackLength/count*.5,-side,15);}
    else if(i%4===2){place(taxi(),d,side,13);place(shop(),d+trackLength/count*.5,-side,19);}
    else {place(chaiStall(),d,side,13);place(auto(),d+trackLength/count*.48,-side,12);}
    place(streetLamp(),d,side,10.5);
    place(utilityPole(),d+trackLength/count*.25,-side,24);
    for(let c=0;c<2;c++)place(cone(),d+trackLength/count*(.18+c*.1),side,6.2+c*.8);
  }
  return group;
}
