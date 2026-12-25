export class BadmintonGame{
 constructor(T,scene,camera,world){
  this.T=T;this.scene=scene;this.camera=camera;this.world=world;this.running=false;this.paused=false;this.scoreYou=0;this.scoreCpu=0;this.target=21;this.move={x:0,y:0};this.keys={x:0,y:0};this.cooldown=0;this.difficulty='normal';this.onScore=()=>{};this.onToast=()=>{};this.onResult=()=>{};
  this.player=this.makePlayer(0x1e9b63);this.cpu=this.makePlayer(0xd6dce0);this.player.position.set(0,0,4.5);this.cpu.position.set(0,0,-4.5);this.scene.add(this.player,this.cpu);
  this.shuttle=this.makeShuttle();this.scene.add(this.shuttle);this.shuttle.visible=false;this.shuttleVel=new T.Vector3();this.shuttleOwner='you';this.rally=false;this.phase=0;
  this.camera.position.set(0,7.7,12.8);this.camera.lookAt(0,1.1,0);
  this.aim=new T.Vector3();
 }
 makePlayer(color){
  const T=this.T,mat=(color)=>new T.MeshStandardMaterial({color,roughness:.65}),g=new T.Group(),shirt=new T.MeshStandardMaterial({color,roughness:.55}),skin=new T.MeshStandardMaterial({color:0xc88f70}),shorts=new T.MeshStandardMaterial({color:0x202b35}),shoe=new T.MeshStandardMaterial({color:0xe8ece8});
  const sphere=(r,m,x,y,z)=>{const o=new T.Mesh(new T.SphereGeometry(r,16,12),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
  const limb=(a,b,r,m)=>{const d=new T.Vector3().subVectors(b,a),o=new T.Mesh(new T.CylinderGeometry(r*.78,r,d.length(),10),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;g.add(o);return o};
  sphere(.22,shirt,0,1.25,0);sphere(.16,skin,0,1.62,0);sphere(.17,shorts,0,.93,0);
  // arms, legs, shoes (articulated-looking static rig)
  limb(new T.Vector3(-.18,1.36,0),new T.Vector3(-.34,.98,.02),.075,skin);limb(new T.Vector3(.18,1.36,0),new T.Vector3(.34,1.08,-.04),.075,skin);
  limb(new T.Vector3(-.09,.83,0),new T.Vector3(-.13,.25,.02),.09,skin);limb(new T.Vector3(.09,.83,0),new T.Vector3(.13,.25,-.02),.09,skin);
  sphere(.13,shoe,-.13,.13,.08);sphere(.13,shoe,.13,.13,.08);
  const racket=new T.Group();const handle=new T.Mesh(new T.CylinderGeometry(.025,.025,.45,8),mat(0x30251c));handle.rotation.z=-.5;handle.position.set(.43,1.25,-.1);racket.add(handle);
  const head=new T.Mesh(new T.TorusGeometry(.19,.018,8,24),mat(0xe5e8e3));head.position.set(.58,1.52,-.1);head.rotation.z=-.35;racket.add(head);g.add(racket);g.userData.racket=racket;
  // hair cap
  sphere(.16,new T.MeshStandardMaterial({color:0x171a1c}),0,1.73,0);
  return g;
 }
 makeShuttle(){const T=this.T,g=new T.Group();const cork=new T.Mesh(new T.SphereGeometry(.09,12,8),new T.MeshStandardMaterial({color:0xf2e6c7}));cork.position.y=-.18;g.add(cork);const cone=new T.Mesh(new T.ConeGeometry(.16,.35,12,1,true),new T.MeshStandardMaterial({color:0xf4f4e9,side:T.DoubleSide,wireframe:false}));cone.position.y=.02;cone.rotation.x=Math.PI;g.add(cone);for(let i=0;i<8;i++){const a=i*Math.PI/4,rod=new T.Mesh(new T.CylinderGeometry(.006,.006,.32,5),new T.MeshStandardMaterial({color:0xd8ddd5}));rod.position.set(Math.cos(a)*.08,.03,Math.sin(a)*.08);rod.rotation.z=.2;g.add(rod)}return g}
 setDifficulty(v){this.difficulty=v}
 setGraphics(v){const ratio=v==='high'?Math.min(devicePixelRatio,2):v==='low'?1:Math.min(devicePixelRatio,1.4);this.rendererRatio=ratio}
 resize(w,h){this.camera.aspect=w/h;this.camera.updateProjectionMatrix()}
 setMove(x,y){this.move.x=x;this.move.y=y}
 setKey(axis,v){this.keys[axis]=v}
 setToast(s){this.onToast(s)}
 start(){this.running=true;this.paused=false;this.scoreYou=0;this.scoreCpu=0;this.onScore(0,0);this.resetRally('you');this.setToast('MATCH START')}
 pause(){this.paused=true}
 resume(){this.paused=false}
 restart(){this.start()}
 resetRally(server){
  this.rally=false;this.shuttle.visible=false;this.shuttleOwner=server;this.server=server;this.phase=0;
  this.player.position.set(0,0,server==='you'?4.4:2.7);this.cpu.position.set(0,0,server==='you'?-4.5:-2.8);
  this.setToast(server==='you'?'YOUR SERVE — TAP A SHOT':'CPU SERVE — GET READY');
  if(server==='cpu')setTimeout(()=>{if(this.running&&!this.paused)this.cpuServe()},650);
 }
 cpuServe(){if(!this.running||this.paused||this.rally)return;this.rally=true;this.shuttle.visible=true;this.shuttle.position.set(0,2.4,-3.7);this.shuttleVel.set((Math.random()-.5)*.8,-.03,5.2);this.shuttleOwner='cpu';this.setToast('CPU SERVE!')}
 shoot(type){
  if(!this.running||this.paused)return;
  if(!this.rally){if(this.server==='you'){this.rally=true;this.shuttle.visible=true;this.shuttle.position.set(this.player.position.x,2.25,this.player.position.z-0.55);this.shuttleVel.set((Math.random()-.5)*.6, type==='lob'?3.2:1.5,-5.6);this.shuttleOwner='you';this.setToast('SERVE!')}return}
  if(this.cooldown>0)return;
  const distance=this.shuttle.position.distanceTo(new this.T.Vector3(this.player.position.x,1.45,this.player.position.z));
  if(distance>4.1){this.setToast('TOO FAR — MOVE CLOSER');return}
  if(this.shuttleOwner!=='you'&&this.shuttleOwner!=='cpu')return;
  this.cooldown=.38;
  // Hit direction is always toward the opponent's half (negative Z).
  let vz=type==='smash'?-10.5:type==='drop'?-3.7:type==='lob'?-7.5:type==='net'?-3.0:-6.4;
  let vy=type==='smash'?1.0:type==='lob'?5.0:type==='drop'?1.5:type==='net'?1.2:3.0;
  const dx=-this.player.position.x+(Math.random()-.5)*1.2;
  this.shuttleVel.set(dx*.55,vy,vz);this.shuttleOwner='you';this.player.userData.racket.rotation.x=-.8;this.setToast(type.toUpperCase()+'!');
 }
 update(dt){
  if(!this.running||this.paused)return;this.cooldown=Math.max(0,this.cooldown-dt);
  const T=this.T,dirX=this.move.x+this.keys.x,dirZ=this.move.y+this.keys.y;
  const speed=3.9;this.player.position.x+=dirX*speed*dt;this.player.position.z-=dirZ*speed*dt;
  this.player.position.x=T.MathUtils.clamp(this.player.position.x,-2.55,2.55);this.player.position.z=T.MathUtils.clamp(this.player.position.z,.65,6.0);
  // Player faces the net; opponent faces player.
  this.player.rotation.y=0;this.cpu.rotation.y=Math.PI;
  // AI movement and return
  if(this.rally){
   if(this.shuttleOwner==='you'){
    const tx=T.MathUtils.clamp(this.shuttle.position.x,-2.45,2.45);
    this.cpu.position.x+=(tx-this.cpu.position.x)*Math.min(1,dt*3.6);
    const tz=T.MathUtils.clamp(this.shuttle.position.z,-5.8,-1.1);
    this.cpu.position.z+=(tz-this.cpu.position.z)*Math.min(1,dt*3.2);
   }else{
    const tx=T.MathUtils.clamp(this.shuttle.position.x,-2.5,2.5);
    this.player.position.x+=(tx-this.player.position.x)*Math.min(1,dt*.85);
   }
   this.shuttleVel.y-=9.8*dt;this.shuttle.position.addScaledVector(this.shuttleVel,dt);
   this.shuttle.rotation.z=Math.atan2(this.shuttleVel.x,-this.shuttleVel.z);
   // CPU contact and return
   if(this.shuttleOwner==='you'&&this.shuttle.position.z<-1.0&&this.shuttle.position.z>-5.6&&this.shuttle.position.y<3.2){
    const dist=this.shuttle.position.distanceTo(new T.Vector3(this.cpu.position.x,1.6,this.cpu.position.z));
    const chance=this.difficulty==='easy'?.48:this.difficulty==='hard'?.96:.78;
    if(dist<1.65&&Math.random()<chance*dt*5){this.shuttleOwner='cpu';const tx=T.MathUtils.clamp(this.player.position.x+(Math.random()-.5)*2,-2.5,2.5);this.shuttleVel.set((tx-this.cpu.position.x)*.65, this.difficulty==='hard'?3.2:2.3, this.difficulty==='easy'?4.5:6.0);this.setToast('CPU RETURNS!')}
   }
   // Landing / out detection
   if(this.shuttle.position.y<.12){
    const landedOnPlayerSide=this.shuttle.position.z>0;
    if(landedOnPlayerSide){this.point('cpu')}else{this.point('you')}
   }
   if(Math.abs(this.shuttle.position.x)>3.25||Math.abs(this.shuttle.position.z)>7.2){this.point(this.shuttleOwner==='you'?'cpu':'you')}
  }
  // smooth follow camera with slight lateral tracking
  const desiredX=this.player.position.x*.22;
  this.camera.position.x+=(desiredX-this.camera.position.x)*Math.min(1,dt*2);
  this.camera.lookAt(this.player.position.x*.1,1.05,-.2);
 }
 point(winner){
  this.rally=false;this.shuttle.visible=false;
  if(winner==='you')this.scoreYou++;else this.scoreCpu++;
  this.onScore(this.scoreYou,this.scoreCpu);this.setToast(winner==='you'?'POINT FOR YOU':'POINT FOR CPU');
  const a=this.scoreYou,b=this.scoreCpu;
  const won=(Math.max(a,b)>=21&&Math.abs(a-b)>=2)||a===30||b===30;
  if(won){this.running=false;setTimeout(()=>this.onResult(a>b?'you':'cpu',a,b),700);return}
  setTimeout(()=>{if(this.running)this.resetRally(winner==='you'?'you':'cpu')},900);
 }
}