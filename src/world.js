export function createWorld(T,scene){
 const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const floorMat=mat(0x9a7654),wallMat=mat(0x102b29),green=mat(0x087c5d,.78),lineMat=mat(0xe9f4e8,.5),dark=mat(0x081c1d),wood=mat(0x78583e);
 const floor=new T.Mesh(new T.PlaneGeometry(44,34),floorMat);floor.rotation.x=-Math.PI/2;floor.position.y=-.18;floor.receiveShadow=true;scene.add(floor);
 // floor boards
 for(let z=-16;z<17;z+=1.25){const l=new T.Mesh(new T.BoxGeometry(44,.018,.025),mat(0x60442f));l.position.set(0,-.16,z);scene.add(l)}
 // far arena wall and banners
 const back=new T.Mesh(new T.BoxGeometry(44,9,.5),wallMat);back.position.set(0,4.3,-15);scene.add(back);
 for(let x=-18;x<=18;x+=6){const banner=new T.Mesh(new T.BoxGeometry(4.7,1.25,.12),mat(x%2?0x124a42:0x123a55));banner.position.set(x,5.5,-14.7);scene.add(banner)}
 // court dimensions 6.1 x 13.4, player side +z
 const court=new T.Mesh(new T.PlaneGeometry(6.1,13.4),green);court.rotation.x=-Math.PI/2;court.position.y=-.05;court.receiveShadow=true;scene.add(court);
 const addLine=(x1,z1,x2,z2)=>{const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz);const m=new T.Mesh(new T.BoxGeometry(.035,.018,len),lineMat);m.position.set((x1+x2)/2,-.025,(z1+z2)/2);m.rotation.y=Math.atan2(dx,dz);scene.add(m)};
 const w=3.05,L=6.7;
 addLine(-w,-L,w,-L);addLine(-w,L,w,L);addLine(-w,-L,-w,L);addLine(w,-L,w,L);
 addLine(-w,0,w,0);addLine(0,-L,0,L);
 addLine(-2.28,-L,-2.28,L);addLine(2.28,-L,2.28,L);
 addLine(-w,-4.55,w,-4.55);addLine(-w,4.55,w,4.55);
 // net with posts and mesh
 const postMat=mat(0x202b2b,.5,.2);
 for(const x of [-3.18,3.18]){const p=new T.Mesh(new T.CylinderGeometry(.055,.07,1.55,12),postMat);p.position.set(x,.73,0);p.castShadow=true;scene.add(p)}
 const net=new T.Mesh(new T.PlaneGeometry(6.35,1.35,32,8),new T.MeshStandardMaterial({color:0xd9e5df,wireframe:true,transparent:true,opacity:.58}));net.position.set(0,1.35,0);scene.add(net);
 const tape=new T.Mesh(new T.BoxGeometry(6.4,.07,.07),mat(0xf1f4eb));tape.position.set(0,2.02,0);scene.add(tape);
 // overhead lighting
 const hemi=new T.HemisphereLight(0xdff6ff,0x54402c,2.0);scene.add(hemi);
 const key=new T.DirectionalLight(0xfff0d8,2.4);key.position.set(-5,12,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-12;key.shadow.camera.right=12;key.shadow.camera.top=15;key.shadow.camera.bottom=-15;scene.add(key);
 for(const x of [-9,0,9]){const light=new T.PointLight(0xe4fff0,35,24,2);light.position.set(x,8,-1);scene.add(light)}
 // spectator stands as tiered benches
 for(const side of [-1,1]){for(let row=0;row<4;row++){const bench=new T.Mesh(new T.BoxGeometry(7,.35,1.0),mat(row%2?0x233d43:0x304d4c));bench.position.set(side*7.2,1.0+row*.55,-1.5-row*.2);scene.add(bench)}
   for(let i=0;i<17;i++){const x=side*(4.2+(i%9)*.7),z=-3.4-Math.floor(i/9)*1.5;const body=new T.Mesh(new T.CylinderGeometry(.12,.17,.55,7),mat([0xb74b3e,0x355f9a,0xc4a36a,0x526b58][i%4]));body.position.set(x,2.2+(i%3)*.48,z);scene.add(body);const head=new T.Mesh(new T.SphereGeometry(.13,8,8),mat(0xc68e6d));head.position.set(x,2.55+(i%3)*.48,z);scene.add(head)}}
 // subtle court perimeter glow strips
 return {courtWidth:6.1,courtLength:13.4};
}