const canvas = document.querySelector("#originGame");
const ctx = canvas.getContext("2d");
const intro = document.querySelector("#intro");
const ending = document.querySelector("#ending");
const transitionCard = document.querySelector("#transitionCard");
const levelSelect = document.querySelector("#levelSelect");
const levelMenuButton = document.querySelector("#levelMenuButton");
const beginOriginButton = document.querySelector("#beginOrigin");
const playAllOriginButton = document.querySelector("#playAllOrigin");
const originMusic = document.querySelector("#originMusic");
const originAudioButton = document.querySelector("#originAudioButton");
const selectedLevelLocation = document.querySelector("#selectedLevelLocation");
const selectedLevelName = document.querySelector("#selectedLevelName");
const selectedLevelObjective = document.querySelector("#selectedLevelObjective");
const runSummary = document.querySelector("#runSummary");
const ui = {
  chapter: document.querySelector("#chapter"), scaleName: document.querySelector("#scaleName"),
  scaleMeasure: document.querySelector("#scaleMeasure"), mass: document.querySelector("#massValue"),
  growth: document.querySelector("#growthBar"), location: document.querySelector("#location"),
  objective: document.querySelector("#objective"), hint: document.querySelector("#hint"),
  ladder: document.querySelector("#scaleLadder"), transitionTitle: document.querySelector("#transitionTitle"),
  transitionCopy: document.querySelector("#transitionCopy"),
};

const stages = [
  { name:"Quantum Foam", measure:"10⁻³⁵ m", location:"ALIEN LABORATORY · CONTAINMENT CORE", objective:"Consume quantum fluctuations", copy:"Vacuum noise becomes structure.", palette:["#020611","#13485a","#79ffe7"], labels:["virtual particle","energy spike","quantum knot"], count:150 },
  { name:"Subatomic", measure:"10⁻¹⁸ m", location:"FIELD ARRAY · FEMTOMETER VIEW", objective:"Pull quarks and particle debris across the horizon", copy:"The containment microscope detects a persistent mass anomaly.", palette:["#03040d","#352468","#c69cff"], labels:["quark cloud","proton","electron"], count:132 },
  { name:"Atomic", measure:"10⁻¹⁰ m", location:"SAMPLE CHAMBER · ATOMIC VIEW", objective:"Unmake atoms and destabilize the sample", copy:"Atoms become worlds. Their bonds become roads.", palette:["#040b0f","#075a64","#8fffea"], labels:["hydrogen","carbon atom","ion"], count:124 },
  { name:"Molecular", measure:"10⁻⁸ m", location:"BIO-SAMPLE · MOLECULAR VIEW", objective:"Consume molecular chains before containment resets", copy:"The sample is no longer a sample. It is terrain.", palette:["#090510","#713452","#ffb1d0"], labels:["protein chain","water molecule","membrane"], count:116 },
  { name:"Apparatus", measure:"10⁻³ m", location:"LAB BENCH · CONTAINMENT DEVICE", objective:"Eat through sensors, conduits, and field emitters", copy:"The microscope loses you. The laboratory cameras find you.", palette:["#071016","#19435b","#9ddfff"], labels:["sensor","coolant bead","circuit shard"], count:108 },
  { name:"Laboratory", measure:"10¹ m", location:"ORBITAL RESEARCH LAB · DECK 19", objective:"Escape the chamber and consume the evacuation deck", copy:"Containment has failed. Personnel are advised to run faster.", palette:["#080b12","#3b2630","#ffb45e"], labels:["lab console","alien scientist","security drone"], count:112 },
  { name:"Space Station", measure:"10³ m", location:"XENITH RESEARCH STATION", objective:"Collapse station modules and reach open space", copy:"Structural integrity is now more of a suggestion.", palette:["#02050b","#122742","#6dbbff"], labels:["habitat module","escape craft","reactor pod"], count:118 },
  { name:"Planetary", measure:"10⁷ m", location:"XENITH SYSTEM · INNER ORBIT", objective:"Consume moons, fleets, and the laboratory's homeworld", copy:"The station was never your prison. The planet was.", palette:["#01040b","#142862","#85b4ff"], labels:["warship","moon","orbital city"], count:112 },
  { name:"Stellar", measure:"10¹¹ m", location:"XENITH STAR SYSTEM", objective:"Feed across the system and consume its star", copy:"The local sun finally fits on the menu.", palette:["#070200","#4c1d08","#ffd36a"], labels:["asteroid belt","gas giant","stellar fragment"], count:120 },
  { name:"Galactic", measure:"10²¹ m", location:"MILKY WAY · OUTER SPIRAL ARM", objective:"Outgrow rival singularities and consume the galaxy", copy:"The camera has nowhere left to retreat.", palette:["#020208","#32114f","#f0bcff"], labels:["star cluster","nebula","dwarf galaxy"], count:128 },
];

const opposition = [
  { label:"vacuum warden", count:10, color:"#ff6f91", behavior:"swarm", speed:178, fire:0, mass:.34 },
  { label:"gluon hunter", count:11, color:"#ff81ec", behavior:"orbit", speed:205, fire:2.2, mass:.38 },
  { label:"ion trap", count:10, color:"#ffcb62", behavior:"turret", speed:95, fire:1.7, mass:.43 },
  { label:"enzyme cutter", count:12, color:"#ff6d9e", behavior:"swarm", speed:218, fire:0, mass:.34 },
  { label:"containment nanite", count:13, color:"#72c9ff", behavior:"orbit", speed:230, fire:1.8, mass:.41 },
  { label:"security drone", count:14, color:"#ff725f", behavior:"hunter", speed:252, fire:1.55, mass:.44 },
  { label:"interceptor", count:15, color:"#65a8ff", behavior:"hunter", speed:270, fire:1.4, mass:.46 },
  { label:"defense fleet", count:16, color:"#78b8ff", behavior:"orbit", speed:292, fire:1.25, mass:.5 },
  { label:"rival seed", count:13, color:"#ffb34e", behavior:"rival", speed:305, fire:0, mass:.58 },
  { label:"rival singularity", count:16, color:"#e98aff", behavior:"rival", speed:325, fire:1.15, mass:.62 },
];

let width=0, height=0, dpr=1, running=false, paused=false, last=0, stageIndex=0, transitionTimer=0, scaleVeilTimer=0, stageTransition=false;
let objects=[], enemies=[], projectiles=[], effects=[], motes=[], mapRooms=[], structures=[], civilians=[], damageMarks=[], antimatterLasers=[], keys=new Set(), elapsed=0, cameraKick=0, mapTotalTargets=0;
let selectedStartStage=0;
let feedCombo=0,comboTimer=0,bestCombo=0;
let musicEnabled=true;
let runStartedAt=0,totalConsumed=0;
const player={x:0,y:0,vx:0,vy:0,mass:1,radius:12,dash:0,pulse:0,angle:0,hit:0};
const cameraState={x:0,y:0};
const world={width:2600,height:1800};

const art={};
for(const [key,file] of Object.entries({
  labArchitecture:"assets/origin/lab-architecture-atlas.png",
  labMachinery:"assets/origin/lab-machinery-atlas.png",
  stationArchitecture:"assets/origin/station-architecture-atlas.png",
  stationMachinery:"assets/origin/station-machinery-atlas.png",
  characters:"assets/origin/alien-crew-security-atlas.png",
  destruction:"assets/origin/destruction-vfx-atlas.png",
})){
  const image=new Image();image.decoding="async";image.src=file;art[key]=image;
}

const atlasRegions={
  labArchitecture:{research:[8,744,322,254],specimen:[337,744,431,254],reactor:[777,744,337,254],security:[1121,744,405,254]},
  stationArchitecture:{command:[10,365,232,177],habitat:[250,365,390,177],medical:[650,365,205,177],cargo:[861,365,210,177],hangar:[1080,365,205,177],reactor:[1290,365,238,177],industrial:[13,557,230,168],security:[255,557,230,168]},
};

function seeded(index, salt=1){ const x=Math.sin(index*917.31+salt*431.7+stageIndex*71.9)*43758.5453; return x-Math.floor(x); }
function resize(){ dpr=Math.min(devicePixelRatio||1,2); width=innerWidth; height=innerHeight; canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
function stageStartMass(index){ return Math.pow(7,index); }
function stageEndMass(index){ return stageStartMass(index)*7; }
function visualRadius(){
  const progress=Math.max(0,Math.min(1,(player.mass-stageStartMass(stageIndex))/(stageEndMass(stageIndex)-stageStartMass(stageIndex))));
  const eased=1-Math.pow(1-progress,1.65);
  return 15+eased*Math.min(width,height)*.19;
}
function stageProgress(){
  if(stageIndex===5||stageIndex===6)return Math.max(0,Math.min(1,mapDestructionProgress()));
  return Math.max(0,Math.min(1,(player.mass-stageStartMass(stageIndex))/(stageEndMass(stageIndex)-stageStartMass(stageIndex))));
}
function feed(mass,color,x,y,r){
  feedCombo=comboTimer>0?feedCombo+1:1;bestCombo=Math.max(bestCombo,feedCombo);comboTimer=1.35;totalConsumed++;
  const multiplier=Math.min(2.5,1+(feedCombo-1)*.045);player.mass+=mass*multiplier;cameraKick=Math.min(1,cameraKick+.07+Math.min(.18,feedCombo*.004));
  effects.push({x,y,color,life:.55,max:.55,r});
}

function buildLadder(){ ui.ladder.replaceChildren(...stages.map((s,i)=>{ const e=document.createElement("span"); e.className=`scale-step${i<stageIndex?" is-past":i===stageIndex?" is-active":""}`; e.textContent=s.name; return e; })); }
function renderLevelSelect(){
  levelSelect.replaceChildren(...stages.map((stage,index)=>{
    const button=document.createElement("button");button.type="button";button.className=`level-option${index===selectedStartStage?" is-selected":""}`;button.style.setProperty("--level-color",stage.palette[2]);
    button.innerHTML=`<b>${String(index+1).padStart(2,"0")} · ${stage.measure}</b><strong>${stage.name}</strong><small>${stage.location}</small>`;
    button.addEventListener("click",()=>{selectedStartStage=index;renderLevelSelect();});return button;
  }));
  const selected=stages[selectedStartStage];selectedLevelLocation.textContent=selected.location;selectedLevelName.textContent=`${String(selectedStartStage+1).padStart(2,"0")} · ${selected.name}`;selectedLevelObjective.textContent=selected.objective;beginOriginButton.textContent=`Enter ${selected.name}`;
}
function addStructure(x,y,w,h,label,color,massScale=.16){structures.push({x,y,w,h,label,color,mass:stageStartMass(stageIndex)*massScale,radius:Math.hypot(w,h)*.42});}
function addRoom(x,y,w,h,label,color){mapRooms.push({x,y,w,h,label,color,integrity:1,destroyed:false});}
function buildApparatusLasers(){
  antimatterLasers=[];
  const layouts=[{x:0,y:330,angle:0,length:world.width},{x:0,y:900,angle:0,length:world.width},{x:580,y:0,angle:Math.PI/2,length:world.height},{x:1780,y:0,angle:Math.PI/2,length:world.height},{x:330,y:80,angle:.58,length:2500}];
  layouts.forEach((laser,index)=>antimatterLasers.push({...laser,state:"idle",timer:1.1+seeded(index,240)*2.8,cycle:4.1+seeded(index,241)*2.2,width:58}));
}
function addRoomMatter(room,count,label,massScale,radiusBase,salt){for(let i=0;i<count;i++){const x=room.x+70+seeded(i,salt)*(room.w-140),y=room.y+70+seeded(i,salt+1)*(room.h-140),speed=label.includes("escape")?80:18;objects.push({x,y,vx:(seeded(i,salt+2)-.5)*speed,vy:(seeded(i,salt+3)-.5)*speed,mass:stageStartMass(stageIndex)*massScale*(.72+seeded(i,salt+4)*.7),radius:radiusBase+seeded(i,salt+5)*radiusBase*.7,label,hue:seeded(i,salt+6),phase:seeded(i,salt+7)*Math.PI*2});}}
function wallRoom(room,gaps=[]){
  const t=24,segments=4;
  for(let i=0;i<segments;i++){
    const topX=room.x+(i+.5)*room.w/segments;if(!gaps.includes(`t${i}`))addStructure(topX,room.y,room.w/segments-16,t,"bulkhead","#63a6b8",.12);
    const bottomX=room.x+(i+.5)*room.w/segments;if(!gaps.includes(`b${i}`))addStructure(bottomX,room.y+room.h,room.w/segments-16,t,"bulkhead","#63a6b8",.12);
  }
  for(let i=0;i<3;i++){
    const sideY=room.y+(i+.5)*room.h/3;if(!gaps.includes(`l${i}`))addStructure(room.x,sideY,t,room.h/3-16,"bulkhead","#63a6b8",.12);
    if(!gaps.includes(`r${i}`))addStructure(room.x+room.w,sideY,t,room.h/3-16,"bulkhead","#63a6b8",.12);
  }
}
function addCivilians(count,label,color){
  const labLines=["WHO TAUGHT IT TO EAT?!","NOT AGAIN!","SAVE THE SNACKS!","THAT WAS MY THESIS!","RUN, INTERN!","I VOTED AGAINST THIS!","MY COFFEE!","UNPLUG REALITY!"];
  const stationLines=["ABANDON SOME SHIP!","WHO PARKED THAT?!","NOT THE REACTOR!","EVAC PODS ARE FULL!","CALL MY SPACE-MOM!","THIS IS ABOVE MY PAY!","DECK 19 IS GONE!","WHY IS IT CUTE?!"];
  const lines=stageIndex===5?labLines:stationLines;
  for(let i=0;i<count;i++){const room=mapRooms[i%mapRooms.length];civilians.push({x:room.x+70+seeded(i,70)*(room.w-140),y:room.y+70+seeded(i,71)*(room.h-140),vx:0,vy:0,phase:seeded(i,72)*6.28,label,color,radius:9+seeded(i,73)*3,mass:stageStartMass(stageIndex)*.035,species:i%4,bodyColor:[color,"#f5a8ff","#ffd27d","#7bd9ff"][i%4],eyeCount:1+i%3,panicLine:lines[i%lines.length],bubbleTimer:seeded(i,78)*6,bubbleLife:0});}
}
function buildLaboratoryMap(){
  world.width=5200;world.height=3400;
  addRoom(1850,1050,1500,1200,"CONTAINMENT CORE","#101d2b");
  addRoom(230,180,1280,760,"SPECIMEN ARCHIVE","#182f42");
  addRoom(1840,180,1520,700,"COMMAND & OBSERVATION","#312437");
  addRoom(3690,180,1260,760,"SECURITY BARRACKS","#2b2534");
  addRoom(180,1320,1350,760,"BIO-RESEARCH WING","#193943");
  addRoom(3660,1320,1370,760,"FIELD REACTOR","#3d241d");
  addRoom(220,2440,1320,700,"EVACUATION BAY","#343023");
  addRoom(1830,2490,1540,600,"SERVICE SPINE","#18252e");
  addRoom(3690,2440,1280,700,"FABRICATION & CARGO","#2d3024");
  mapRooms.forEach((room,index)=>wallRoom(room,index===0?["l1","r1","t1","t2","b1","b2"]:[index%2?"l1":"r1","b1"]));
  const core=mapRooms[0],cx=core.x+core.w/2,cy=core.y+core.h/2;
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,x=cx+Math.cos(a)*575,y=cy+Math.sin(a)*430;addStructure(x,y,86,62,"antimatter interceptor",i%2?"#ff52df":"#66e8ff",.11);}
  for(let i=0;i<64;i++){const room=mapRooms[1+i%(mapRooms.length-1)];const x=room.x+90+seeded(i,74)*(room.w-180),y=room.y+90+seeded(i,75)*(room.h-180);addStructure(x,y,42+seeded(i,76)*82,30+seeded(i,77)*56,i%7===0?"containment pod":i%4===0?"lab console":"equipment",i%7===0?"#80f7e5":"#ffb45e",.08);}
  addRoomMatter(mapRooms[1],24,"specimen culture",.055,7,141);addRoomMatter(mapRooms[4],30,"bio sample",.045,6,151);addRoomMatter(mapRooms[5],14,"reactor condensate",.13,13,161);addRoomMatter(mapRooms[8],18,"fabrication stock",.09,11,171);
  addCivilians(76,"alien scientist","#80f7b1");player.x=cx;player.y=cy;
}
function buildStationMap(){
  world.width=6200;world.height=4000;
  const modules=[
    [2500,1450,1200,900,"CENTRAL COMMAND","#142f48"],[250,240,1500,820,"HABITAT RING","#173956"],[2220,220,1760,800,"MEDICAL & LIFE SUPPORT","#183e43"],[4450,240,1500,820,"DOCKING ARRAY","#18324e"],
    [180,1550,1550,900,"CARGO WAREHOUSES","#332d28"],[4450,1540,1550,920,"HANGAR DECKS","#232c3b"],[200,2860,1550,820,"INDUSTRIAL FABRICATION","#343126"],[2280,2860,1640,820,"REACTOR & COOLANT","#47241c"],[4470,2860,1500,820,"ESCAPE POD CONTROL","#343126"],
  ];
  modules.forEach(m=>addRoom(...m));mapRooms.forEach((room,index)=>wallRoom(room,index===0?["l1","r1","t1","t2","b1","b2"]:[index%2?"r1":"l1","b1"]));
  const corridors=[[1750,610,470,110],[3980,610,470,110],[1730,1870,770,120],[3700,1870,750,120],[1750,3250,530,110],[3920,3250,550,110],[3000,1020,120,430],[3000,2350,120,510]];
  corridors.forEach(([x,y,w,h],i)=>{addRoom(x,y,w,h,"TRANSIT TUBE","#102b3b");addStructure(x+w/2,y-14,w,22,"hull conduit","#6bb7d8",.1);addStructure(x+w/2,y+h+14,w,22,"hull conduit","#6bb7d8",.1);});
  for(let i=0;i<82;i++){const room=mapRooms[i%9];const x=room.x+85+seeded(i,80)*(room.w-170),y=room.y+75+seeded(i,81)*(room.h-150);addStructure(x,y,52+seeded(i,82)*105,34+seeded(i,83)*68,i%7===0?"escape craft":i%5===0?"reactor pod":"station module",i%7===0?"#ffcf72":"#68bfff",.09);}
  addRoomMatter(mapRooms[1],28,"habitat cluster",.05,7,181);addRoomMatter(mapRooms[4],22,"cargo pallet",.11,13,191);addRoomMatter(mapRooms[5],18,"escape craft",.09,12,201);addRoomMatter(mapRooms[6],20,"fabrication assembly",.1,12,211);addRoomMatter(mapRooms[7],16,"reactor core",.16,15,221);addRoomMatter(mapRooms[8],20,"escape pod",.085,11,231);
  addCivilians(96,"station crew","#83d6ff");player.x=world.width/2;player.y=world.height/2;
}
function buildStageMap(){mapRooms=[];structures=[];civilians=[];damageMarks=[];antimatterLasers=[];world.width=2600;world.height=1800;if(stageIndex===4)buildApparatusLasers();if(stageIndex===5)buildLaboratoryMap();if(stageIndex===6)buildStationMap();mapTotalTargets=objects.length+enemies.length+structures.length+civilians.length+(stageIndex===6?mapRooms.filter(room=>!room.label.includes("TRANSIT")).length:0);}
function makeObjects(){
  const s=stages[stageIndex]; objects=[]; enemies=[]; projectiles=[]; effects=[]; motes=[];mapRooms=[];structures=[];civilians=[];damageMarks=[];
  world.width=stageIndex===5?5200:stageIndex===6?6200:2600;world.height=stageIndex===5?3400:stageIndex===6?4000:1800;
  for(let i=0;i<s.count;i++){
    const edibleMass=stageStartMass(stageIndex)*(0.075+seeded(i,2)*0.215);
    objects.push({x:90+seeded(i,3)*(world.width-180),y:90+seeded(i,4)*(world.height-180),vx:(seeded(i,5)-.5)*18,vy:(seeded(i,6)-.5)*18,mass:edibleMass,radius:5+seeded(i,7)*16,label:s.labels[i%s.labels.length],hue:seeded(i,8),phase:seeded(i,9)*Math.PI*2});
  }
  const foe=opposition[stageIndex];
  for(let i=0;i<foe.count;i++){
    const angle=(i/foe.count)*Math.PI*2+seeded(i,25)*.7;
    const distance=330+seeded(i,26)*820;
    enemies.push({
      x:Math.max(70,Math.min(world.width-70,world.width/2+Math.cos(angle)*distance)),
      y:Math.max(70,Math.min(world.height-70,world.height/2+Math.sin(angle)*distance*.7)),
      vx:0,vy:0,label:foe.label,color:foe.color,behavior:foe.behavior,speed:foe.speed,
      mass:stageStartMass(stageIndex)*(foe.mass+seeded(i,27)*.95),radius:14+seeded(i,28)*9,
      phase:seeded(i,29)*Math.PI*2,fire:foe.fire?foe.fire*(.65+seeded(i,30)*.7):0,
      fireTimer:foe.fire?seeded(i,31)*foe.fire:0,contact:0,
    });
  }
  for(let i=0;i<180;i++) motes.push({x:seeded(i,10)*world.width,y:seeded(i,11)*world.height,r:.4+seeded(i,12)*1.8,a:.12+seeded(i,13)*.65});
  buildStageMap();
  if(stageIndex===5){const cx=mapRooms[0].x+mapRooms[0].w/2,cy=mapRooms[0].y+mapRooms[0].h/2;enemies.forEach((enemy,i)=>{if(i<10){const a=i/10*Math.PI*2;enemy.x=cx+Math.cos(a)*485;enemy.y=cy+Math.sin(a)*365;enemy.label="antimatter sentry";enemy.behavior="turret";enemy.speed=55;}else{enemy.x=mapRooms[3].x+120+seeded(i,101)*(mapRooms[3].w-240);enemy.y=mapRooms[3].y+120+seeded(i,102)*(mapRooms[3].h-240);enemy.label="security guard";}});}
}
function mapRemainingTargets(){return objects.length+enemies.length+structures.length+civilians.length+(stageIndex===6?mapRooms.filter(room=>!room.destroyed&&!room.label.includes("TRANSIT")).length:0);}
function mapDestructionProgress(){return mapTotalTargets?1-mapRemainingTargets()/mapTotalTargets:0;}
function updateUi(){
  const s=stages[stageIndex], start=stageStartMass(stageIndex), end=stageEndMass(stageIndex);
  ui.chapter.textContent=`CONTAINMENT SCALE ${String(stageIndex+1).padStart(2,"0")}`; ui.scaleName.textContent=s.name;
  ui.scaleMeasure.textContent=`Event horizon: ${s.measure}`; ui.mass.textContent=player.mass<1000?player.mass.toFixed(2):player.mass.toExponential(2);
  ui.growth.style.width=`${Math.min(100,(player.mass-start)/(end-start)*100)}%`; ui.location.textContent=s.location; ui.objective.textContent=s.objective;
  if(stageIndex===5||stageIndex===6){const progress=mapDestructionProgress(),destroyed=Math.floor(progress*100);if(stageIndex===5)ui.objective.textContent=progress<.12?"Escape the antimatter interceptor ring":progress<.34?"Breach security and enter the research wings":progress<.58?"Consume the laboratory's power and specimen systems":"Reach the evacuation deck and collapse the laboratory";else ui.objective.textContent=progress<.18?"Break out of central command":progress<.42?"Choose a route through habitation, cargo, or the hangars":progress<.62?"Consume the reactor network and disable evacuation":"Collapse the remaining station and reach open space";ui.hint.textContent=`MAP DESTRUCTION ${destroyed}% · ${civilians.length} civilians fleeing · ${enemies.length} defenders active${feedCombo>1?` · ${feedCombo}× feed chain`:""}`;ui.growth.style.width=`${destroyed}%`;}
  else {const progress=Math.floor(stageProgress()*100);ui.hint.textContent=`${progress}% TO SCALE BREACH · ${enemies.length} ${opposition[stageIndex].label}${enemies.length===1?"":"s"} active${feedCombo>1?` · ${feedCombo}× feed chain`:""}`;}
}
function reset(){ stageIndex=selectedStartStage; elapsed=0; transitionTimer=0;scaleVeilTimer=0;stageTransition=false;paused=false;feedCombo=0;comboTimer=0;bestCombo=0;player.x=world.width/2;player.y=world.height/2;player.vx=0;player.vy=0;player.mass=stageStartMass(stageIndex);player.radius=12;player.hit=0;player.pulse=0;buildLadder();makeObjects();cameraState.x=player.x;cameraState.y=player.y;updateUi();ending.hidden=true; }
function launchCorePlanetaryMode(){
  sessionStorage.setItem("originPlanetaryHandoff","1");
  const veil=document.createElement("div");veil.className="planetary-handoff";veil.innerHTML="<div class=\"handoff-station\"></div><div class=\"handoff-planet\"></div><strong>OPEN SPACE</strong><span>The station falls behind you.</span>";document.body.appendChild(veil);
  requestAnimationFrame(()=>veil.classList.add("is-active"));setTimeout(()=>{window.location.href="core.html?launch=origin-planetary";},1250);
}
function syncOriginMusic(){originMusic.volume=.42;originMusic.muted=!musicEnabled;originAudioButton.textContent=musicEnabled?"Music On":"Music Off";originAudioButton.setAttribute("aria-pressed",String(musicEnabled));if(musicEnabled)originMusic.play().catch(()=>{});}
function begin(){
  if(selectedStartStage===7){launchCorePlanetaryMode();return;}
  reset();intro.hidden=true;running=true;last=performance.now();runStartedAt=performance.now();totalConsumed=0;if(musicEnabled)originMusic.play().catch(()=>{});
}
function showLevelMenu(){running=false;keys.clear();selectedStartStage=stageIndex;renderLevelSelect();ending.hidden=true;intro.hidden=false;}

function beginBreach(){
  if(stageTransition)return;
  if(stageIndex>=stages.length-1){running=false;const seconds=Math.max(1,Math.round((performance.now()-runStartedAt)/1000)),minutes=Math.floor(seconds/60),remainder=String(seconds%60).padStart(2,"0");runSummary.textContent=`RUN ${minutes}:${remainder} · ${totalConsumed} CONSUMED · BEST CHAIN ${bestCombo}× · FINAL MASS ${player.mass.toExponential(2)}`;ending.hidden=false;return;}
  stageTransition=true;transitionTimer=2.35;
  ui.transitionTitle.textContent=`${stages[stageIndex].name} limit reached`;ui.transitionCopy.textContent="The horizon fills the frame. Pulling back to the next order of scale…";
  transitionCard.hidden=false;transitionCard.style.animation="none";void transitionCard.offsetWidth;transitionCard.style.animation="breach 2.35s both";
}
function completeBreach(){
  if(stageIndex===6){launchCorePlanetaryMode();return;}
  stageIndex++; player.mass=stageStartMass(stageIndex); player.vx*=.25;player.vy*=.25; cameraKick=0;
  makeObjects();if(stageIndex===7){player.x=world.width/2;player.y=world.height/2;}buildLadder();updateUi();scaleVeilTimer=.72;stageTransition=false;
  ui.transitionTitle.textContent=stages[stageIndex].name;ui.transitionCopy.textContent=stages[stageIndex].copy;
  transitionCard.style.animation="none";void transitionCard.offsetWidth;transitionCard.style.animation="breach .72s both";
}
function updateStageMap(dt){
  if(stageIndex!==5&&stageIndex!==6)return;
  civilians=civilians.filter((alien,index)=>{
    alien.phase+=dt*8;
    const dx=alien.x-player.x,dy=alien.y-player.y,dist=Math.max(1,Math.hypot(dx,dy));
    const panic=dist<850;
    if(panic){alien.vx+=dx/dist*680*dt;alien.vy+=dy/dist*680*dt;alien.bubbleTimer-=dt;if(alien.bubbleTimer<=0){alien.bubbleLife=2.1;alien.bubbleTimer=5.5+seeded(index+Math.floor(elapsed),91)*5;}}
    else {alien.vx+=Math.cos(alien.phase+index)*32*dt;alien.vy+=Math.sin(alien.phase*.7+index)*32*dt;}
    alien.bubbleLife=Math.max(0,alien.bubbleLife-dt);
    const cap=panic?290:85,speed=Math.hypot(alien.vx,alien.vy)||1;if(speed>cap){alien.vx=alien.vx/speed*cap;alien.vy=alien.vy/speed*cap;}
    const drag=Math.pow(.91,dt*60);alien.vx*=drag;alien.vy*=drag;alien.x=Math.max(35,Math.min(world.width-35,alien.x+alien.vx*dt));alien.y=Math.max(35,Math.min(world.height-35,alien.y+alien.vy*dt));
    if(dist<player.radius+alien.radius){feed(alien.mass,alien.color,alien.x,alien.y,alien.radius*2);return false;}return true;
  });
  structures=structures.filter(part=>{
    const nearestX=Math.max(part.x-part.w/2,Math.min(player.x,part.x+part.w/2));
    const nearestY=Math.max(part.y-part.h/2,Math.min(player.y,part.y+part.h/2));
    const dx=player.x-nearestX,dy=player.y-nearestY,dist=Math.hypot(dx,dy);
    if(dist>=player.radius)return true;
    if(player.mass>part.mass*.82){feed(part.mass*.28,part.color,part.x,part.y,part.radius);damageMarks.push({x:part.x,y:part.y,r:Math.min(90,18+part.radius*.35),angle:seeded(damageMarks.length,94)*6.28,color:part.color});cameraKick=Math.min(1,cameraKick+.2);return false;}
    const safe=Math.max(1,dist),push=player.radius-dist+4;player.x+=dx/safe*push;player.y+=dy/safe*push;player.vx*=.35;player.vy*=.35;return true;
  });
  if(stageIndex===6){
    for(const room of mapRooms){
      if(room.destroyed||room.label.includes("TRANSIT"))continue;
      const inside=player.x>room.x-player.radius&&player.x<room.x+room.w+player.radius&&player.y>room.y-player.radius&&player.y<room.y+room.h+player.radius;
      if(!inside||player.mass<stageStartMass(stageIndex)*1.18)continue;
      const localStructures=structures.filter(part=>part.x>room.x&&part.x<room.x+room.w&&part.y>room.y&&part.y<room.y+room.h).length;
      const localMatter=objects.filter(o=>o.x>room.x&&o.x<room.x+room.w&&o.y>room.y&&o.y<room.y+room.h).length;
      if(localStructures+localMatter<8||player.radius>95){room.integrity-=dt*(.22+player.radius/520);cameraKick=Math.min(1,cameraKick+dt*.16);if(Math.random()<dt*14)damageMarks.push({x:player.x+(Math.random()-.5)*player.radius*2,y:player.y+(Math.random()-.5)*player.radius*2,r:35+Math.random()*70,angle:Math.random()*6.28,color:"#ff784f"});}
      if(room.integrity<=0){room.destroyed=true;feed(stageStartMass(stageIndex)*.38,"#79c7ff",room.x+room.w/2,room.y+room.h/2,Math.min(room.w,room.h)*.35);effects.push({x:room.x+room.w/2,y:room.y+room.h/2,color:"#ff8c5a",life:1.25,max:1.25,r:180});}
    }
  }
}
function killPlayerWithAntimatter(){
  if(player.hit>5)return;player.hit=9;cameraKick=1;effects.push({x:player.x,y:player.y,color:"#ff244f",life:1.1,max:1.1,r:110});ui.transitionTitle.textContent="EVENT HORIZON ANNIHILATED";ui.transitionCopy.textContent="Antimatter is not edible. Reconstituting the experiment…";transitionCard.hidden=false;
  setTimeout(()=>{if(stageIndex===4){player.mass=stageStartMass(stageIndex);player.vx=0;player.vy=0;player.hit=0;player.pulse=0;transitionCard.hidden=true;makeObjects();cameraState.x=player.x;cameraState.y=player.y;last=performance.now();}},900);
}
function updateAntimatterLasers(dt){
  if(stageIndex!==4||stageTransition)return;
  for(const laser of antimatterLasers){laser.timer-=dt;if(laser.state==="idle"&&laser.timer<=0){laser.state="warning";laser.timer=2;}else if(laser.state==="warning"&&laser.timer<=0){laser.state="firing";laser.timer=.48;}else if(laser.state==="firing"){const nx=-Math.sin(laser.angle),ny=Math.cos(laser.angle),distance=Math.abs((player.x-laser.x)*nx+(player.y-laser.y)*ny),along=(player.x-laser.x)*Math.cos(laser.angle)+(player.y-laser.y)*Math.sin(laser.angle);if(distance<laser.width*.5+player.radius*.72&&along>-player.radius&&along<laser.length+player.radius)killPlayerWithAntimatter();if(laser.timer<=0){laser.state="idle";laser.timer=laser.cycle;}}}
}
function stageReadyForBreach(){
  if(stageIndex===5)return mapDestructionProgress()>=.68&&player.mass>=stageStartMass(stageIndex)*1.9;
  if(stageIndex===6)return mapDestructionProgress()>=.64&&player.mass>=stageStartMass(stageIndex)*1.9;
  return player.mass>=stageEndMass(stageIndex);
}

function update(dt){
  elapsed+=dt;
  comboTimer=Math.max(0,comboTimer-dt);if(comboTimer===0)feedCombo=0;
  player.pulse=Math.max(0,player.pulse-dt);
  if(stageTransition){transitionTimer=Math.max(0,transitionTimer-dt);if(transitionTimer===0)completeBreach();}
  scaleVeilTimer=Math.max(0,scaleVeilTimer-dt);if(scaleVeilTimer===0&&!stageTransition)transitionCard.hidden=true;
  let dx=(keys.has("d")||keys.has("arrowright")?1:0)-(keys.has("a")||keys.has("arrowleft")?1:0);
  let dy=(keys.has("s")||keys.has("arrowdown")?1:0)-(keys.has("w")||keys.has("arrowup")?1:0); const len=Math.hypot(dx,dy)||1;dx/=len;dy/=len;
  player.dash=Math.max(0,player.dash-dt); const boosting=(keys.has("shift")&&player.dash<=0); if(boosting)player.dash=.48;
  const thrust=boosting?2150:1120, drag=Math.pow(.89,dt*60);player.vx=(player.vx+dx*thrust*dt)*drag;player.vy=(player.vy+dy*thrust*dt)*drag;
  const cap=boosting?880:520,speed=Math.hypot(player.vx,player.vy);if(speed>cap){player.vx=player.vx/speed*cap;player.vy=player.vy/speed*cap;}
  player.x=Math.max(25,Math.min(world.width-25,player.x+player.vx*dt));player.y=Math.max(25,Math.min(world.height-25,player.y+player.vy*dt));player.angle+=dt*(1.5+speed/500);player.radius=visualRadius();
  const cameraFollow=1-Math.exp(-dt*7.5);cameraState.x+=(player.x-cameraState.x)*cameraFollow;cameraState.y+=(player.y-cameraState.y)*cameraFollow;
  player.hit=Math.max(0,player.hit-dt);
  for(const o of objects){
    const ox=player.x-o.x,oy=player.y-o.y,od=Math.max(1,Math.hypot(ox,oy));
    const dashVacuum=player.dash>0?1.65:1,captureRange=(250+player.radius*1.8)*dashVacuum;
    if(od<captureRange){const pull=(1-od/captureRange)*(210+player.radius*2.4)*dashVacuum;o.vx+=ox/od*pull*dt;o.vy+=oy/od*pull*dt;}
    o.x+=o.vx*dt;o.y+=o.vy*dt;o.phase+=dt;if(o.x<20||o.x>world.width-20)o.vx*=-1;if(o.y<20||o.y>world.height-20)o.vy*=-1;
  }
  objects=objects.filter(o=>{if(Math.hypot(o.x-player.x,o.y-player.y)<player.radius+o.radius){feed(o.mass,stages[stageIndex].palette[2],o.x,o.y,o.radius);return false;}return true;});
  updateAntimatterLasers(dt);
  updateStageMap(dt);
  enemies=enemies.filter((enemy,index)=>{
    enemy.contact=Math.max(0,enemy.contact-dt);enemy.phase+=dt*2;
    const ex=player.x-enemy.x,ey=player.y-enemy.y,dist=Math.max(1,Math.hypot(ex,ey));
    const playerDominates=player.mass>enemy.mass*1.18;
    let drive=playerDominates?-1:1;
    if(enemy.behavior==="orbit") drive=playerDominates?-1:.52;
    if(enemy.behavior==="turret") drive=dist>520?.35:dist<330?-.5:0;
    const orbit=enemy.behavior==="orbit"?.75:enemy.behavior==="swarm"?.38:0;
    enemy.vx+=(ex/dist*drive-ey/dist*orbit)*enemy.speed*dt;
    enemy.vy+=(ey/dist*drive+ex/dist*orbit)*enemy.speed*dt;
    const enemyCap=enemy.speed*(enemy.behavior==="rival"?1.2:1),enemySpeed=Math.hypot(enemy.vx,enemy.vy)||1;
    if(enemySpeed>enemyCap){enemy.vx=enemy.vx/enemySpeed*enemyCap;enemy.vy=enemy.vy/enemySpeed*enemyCap;}
    const enemyDrag=Math.pow(.975,dt*60);enemy.vx*=enemyDrag;enemy.vy*=enemyDrag;enemy.x+=enemy.vx*dt;enemy.y+=enemy.vy*dt;
    if(enemy.x<30||enemy.x>world.width-30)enemy.vx*=-1;if(enemy.y<30||enemy.y>world.height-30)enemy.vy*=-1;
    enemy.x=Math.max(30,Math.min(world.width-30,enemy.x));enemy.y=Math.max(30,Math.min(world.height-30,enemy.y));
    if(enemy.fire){enemy.fireTimer-=dt;if(enemy.fireTimer<=0&&dist<820){enemy.fireTimer=enemy.fire;const lead=dist/390;const tx=player.x+player.vx*lead*.35-enemy.x,ty=player.y+player.vy*lead*.35-enemy.y,tl=Math.hypot(tx,ty)||1;projectiles.push({x:enemy.x,y:enemy.y,vx:tx/tl*390,vy:ty/tl*390,radius:4,color:enemy.color,life:3});}}
    if(dist<player.radius+enemy.radius){
      if(playerDominates){feed(enemy.mass*.48,enemy.color,enemy.x,enemy.y,enemy.radius*2);cameraKick=1;return false;}
      if(enemy.contact<=0&&player.hit<=0){const loss=Math.min(player.mass-stageStartMass(stageIndex)*.72,stageStartMass(stageIndex)*.16);player.mass=Math.max(stageStartMass(stageIndex)*.72,player.mass-Math.max(0,loss));player.vx-=ex/dist*520;player.vy-=ey/dist*520;enemy.vx+=ex/dist*260;enemy.vy+=ey/dist*260;player.hit=.55;enemy.contact=.8;cameraKick=.8;}
    }
    return true;
  });
  projectiles=projectiles.filter(shot=>{shot.life-=dt;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;if(shot.life<=0)return false;if(Math.hypot(shot.x-player.x,shot.y-player.y)<player.radius+shot.radius&&player.hit<=0){player.mass=Math.max(stageStartMass(stageIndex)*.72,player.mass-stageStartMass(stageIndex)*.09);player.hit=.38;player.vx+=shot.vx*.42;player.vy+=shot.vy*.42;cameraKick=.65;return false;}return shot.x>0&&shot.x<world.width&&shot.y>0&&shot.y<world.height;});
  effects=effects.map(effect=>({...effect,life:effect.life-dt})).filter(effect=>effect.life>0);
  if(objects.length<58&&stageIndex!==5&&stageIndex!==6){ const base=objects.length+Math.floor(elapsed*10);for(let i=0;i<36;i++){objects.push({x:seeded(base+i,14)*world.width,y:seeded(base+i,15)*world.height,vx:(seeded(base+i,16)-.5)*22,vy:(seeded(base+i,17)-.5)*22,mass:stageStartMass(stageIndex)*(.075+seeded(base+i,18)*.19),radius:5+seeded(base+i,19)*14,label:stages[stageIndex].labels[i%3],hue:seeded(base+i,20),phase:seeded(base+i,21)*6.28});}}
  if(stageReadyForBreach()&&!stageTransition)beginBreach(); cameraKick=Math.max(0,cameraKick-dt*1.8);updateUi();
}
function triggerGravityPulse(){
  if(!running||paused||stageTransition||player.pulse>0)return;player.pulse=3.2;const range=360+player.radius*2.2;
  effects.push({x:player.x,y:player.y,color:"#9effef",life:.9,max:.9,r:range*.18,kind:"pulse",range});
  projectiles=projectiles.filter(shot=>Math.hypot(shot.x-player.x,shot.y-player.y)>range);
  for(const enemy of enemies){const dx=enemy.x-player.x,dy=enemy.y-player.y,d=Math.max(1,Math.hypot(dx,dy));if(d<range){const force=(1-d/range)*820;enemy.vx+=dx/d*force;enemy.vy+=dy/d*force;enemy.contact=.7;}}
  for(const o of objects){const dx=player.x-o.x,dy=player.y-o.y,d=Math.max(1,Math.hypot(dx,dy));if(d<range*1.25){const force=(1-d/(range*1.25))*680;o.vx+=dx/d*force;o.vy+=dy/d*force;}}
}

function baseCameraZoom(){return Math.max(.44,Math.min(1.05,width/1250));}
function camera(){
  const base=baseCameraZoom();let scale=1-stageProgress()*.28;
  if(stageTransition){const progress=1-transitionTimer/2.35;scale=1-(1-Math.pow(1-progress,3))*.86;}
  return{x:cameraState.x,y:cameraState.y,zoom:base*scale};
}
function playerScreenRadius(c){
  return player.radius*c.zoom;
}
function screen(p,c){return{x:(p.x-c.x)*c.zoom+width/2,y:(p.y-c.y)*c.zoom+height/2};}
function drawBackdrop(s,c){
  const g=ctx.createRadialGradient(width/2,height/2,0,width/2,height/2,Math.max(width,height)*.78);g.addColorStop(0,s.palette[1]);g.addColorStop(.52,s.palette[0]);g.addColorStop(1,"#000107");ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
  ctx.save();ctx.globalAlpha=.34;ctx.strokeStyle=s.palette[2];ctx.lineWidth=1;
  if(stageIndex<=1){
    ctx.globalAlpha=.18;
    for(let i=0;i<42;i++){const x=(seeded(i,40)*width+Math.sin(elapsed*.22+i)*24)%width,y=(seeded(i,41)*height+Math.cos(elapsed*.18+i)*18)%height;ctx.fillStyle=s.palette[2];ctx.beginPath();ctx.arc(x,y,.7+seeded(i,42)*1.8,0,Math.PI*2);ctx.fill();}
  } else if(stageIndex<=3){
    const spacing=170;ctx.globalAlpha=.16;
    for(let x=-spacing;x<width+spacing;x+=spacing){for(let y=-spacing;y<height+spacing;y+=spacing){const wob=Math.sin(x*.02+y*.017+elapsed)*9;ctx.beginPath();ctx.moveTo(x+wob,y);ctx.lineTo(x+spacing*.72,y+Math.sin(x)*20);ctx.stroke();}}
  }
  else if(stageIndex===4){ctx.globalAlpha=.25;for(let x=-200;x<width+300;x+=260){ctx.fillStyle=x%520===0?"#8deee1":"#6294b1";ctx.fillRect(x,0,3,height);ctx.fillRect(x+75,0,1,height);}for(let y=140;y<height;y+=210){ctx.fillRect(0,y,width,2);}}
  else {for(const m of motes){const p=screen(m,c);ctx.globalAlpha=m.a;ctx.fillStyle=m.r>1.4?s.palette[2]:"#fff";ctx.beginPath();ctx.arc(p.x,p.y,m.r*(stageIndex>7?1.5:1),0,Math.PI*2);ctx.fill();}}
  ctx.restore();
  if(stageIndex===7){ctx.fillStyle="#163766";ctx.beginPath();ctx.arc(width*.78,height*.28,Math.min(width,height)*.18,0,Math.PI*2);ctx.fill();}
  if(stageIndex===8){const sg=ctx.createRadialGradient(width*.77,height*.3,0,width*.77,height*.3,130);sg.addColorStop(0,"#fff");sg.addColorStop(.15,"#ffd56a");sg.addColorStop(1,"rgba(255,130,20,0)");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(width*.77,height*.3,130,0,Math.PI*2);ctx.fill();}
  if(stageIndex===9){ctx.save();ctx.translate(width*.75,height*.34);ctx.rotate(-.3);for(let a=0;a<3;a++){ctx.strokeStyle=`rgba(220,150,255,${.18-a*.035})`;ctx.lineWidth=26-a*7;ctx.beginPath();for(let t=0;t<Math.PI*3;t+=.06){const r=8+t*18;ctx.lineTo(Math.cos(t+a*2.1)*r,Math.sin(t+a*2.1)*r*.42);}ctx.stroke();}ctx.restore();}
}
function drawScaleRoutes(c){
  if(stageIndex>4)return;
  const s=stages[stageIndex],nodes=[];
  for(let i=0;i<7;i++)nodes.push({x:260+seeded(i,112)*(world.width-520),y:240+seeded(i,113)*(world.height-480),r:70+seeded(i,114)*95});
  ctx.save();ctx.globalAlpha=.22;ctx.strokeStyle=s.palette[2];ctx.lineWidth=Math.max(1,c.zoom*2);ctx.setLineDash([12*c.zoom,18*c.zoom]);
  ctx.beginPath();for(let i=0;i<nodes.length;i++){const p=screen(nodes[i],c);if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}ctx.stroke();ctx.setLineDash([]);
  nodes.forEach((node,i)=>{const p=screen(node,c),r=node.r*c.zoom,pulse=1+Math.sin(elapsed*2+i)*.08;ctx.globalAlpha=.14+i*.012;ctx.fillStyle=s.palette[1];ctx.strokeStyle=i%2?s.palette[2]:"#fff";ctx.lineWidth=Math.max(1,2*c.zoom);
    if(stageIndex===0){for(let ring=1;ring<=3;ring++){ctx.beginPath();ctx.arc(p.x,p.y,r*pulse*ring*.32,0,Math.PI*2);ctx.stroke();}}
    else if(stageIndex===1){ctx.beginPath();ctx.ellipse(p.x,p.y,r*pulse,r*.38,elapsed*.12+i,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(p.x,p.y,r*.38,r*pulse,elapsed*-.1-i,0,Math.PI*2);ctx.stroke();}
    else if(stageIndex===2){ctx.beginPath();ctx.arc(p.x,p.y,r*.34,0,Math.PI*2);ctx.fill();for(let orbit=0;orbit<3;orbit++){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(orbit*1.047+i);ctx.beginPath();ctx.ellipse(0,0,r,r*.34,0,0,Math.PI*2);ctx.stroke();ctx.restore();}}
    else if(stageIndex===3){ctx.beginPath();for(let a=0;a<Math.PI*2;a+=Math.PI/12){const rr=r*(.86+.12*Math.sin(a*7+elapsed));ctx.lineTo(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr);}ctx.closePath();ctx.stroke();}
    else {ctx.strokeRect(p.x-r,p.y-r*.62,r*2,r*1.24);for(let q=-1;q<=1;q++){ctx.beginPath();ctx.moveTo(p.x-r,p.y+q*r*.3);ctx.lineTo(p.x+r,p.y-q*r*.3);ctx.stroke();}}
  });ctx.restore();
}
function drawMomentum(){
  if(feedCombo<2||comboTimer<=0)return;const strength=Math.min(1,comboTimer/.45);ctx.save();ctx.globalAlpha=strength;ctx.textAlign="center";ctx.shadowColor=stages[stageIndex].palette[2];ctx.shadowBlur=18;ctx.fillStyle="#f4fffc";ctx.font=`800 ${Math.min(42,20+feedCombo*.55)}px ui-monospace,monospace`;ctx.fillText(`${feedCombo}× FEED`,width/2,height*.2);ctx.font="700 10px ui-monospace,monospace";ctx.fillStyle=stages[stageIndex].palette[2];ctx.fillText(`MASS FLOW +${Math.min(150,Math.round((Math.min(2.5,1+(feedCombo-1)*.045)-1)*100))}%`,width/2,height*.2+20);ctx.restore();
}
function drawEdgeSignals(c){
  if(stageIndex>=5||objects.length===0)return;
  const candidates=objects.map(o=>({o,d:Math.hypot(o.x-player.x,o.y-player.y)})).sort((a,b)=>a.d-b.d).slice(0,7);
  ctx.save();ctx.font="700 8px ui-monospace,monospace";ctx.textAlign="center";
  for(const {o,d} of candidates){const p=screen(o,c);if(p.x>36&&p.x<width-36&&p.y>80&&p.y<height-36)continue;const angle=Math.atan2(p.y-height/2,p.x-width/2),margin=42,x=Math.max(margin,Math.min(width-margin,width/2+Math.cos(angle)*width*.46)),y=Math.max(90,Math.min(height-margin,height/2+Math.sin(angle)*height*.43));ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=.35+Math.min(.55,500/d);ctx.fillStyle=stages[stageIndex].palette[2];ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(-6,-5);ctx.lineTo(-6,5);ctx.closePath();ctx.fill();ctx.restore();}
  ctx.restore();
}
function drawMapRadar(){
  if(stageIndex!==5&&stageIndex!==6)return;
  const radarW=Math.min(210,width*.28),radarH=radarW*(world.height/world.width),x=width-radarW-26,y=height-radarH-28;
  ctx.save();ctx.globalAlpha=.88;ctx.fillStyle="rgba(2,8,14,.78)";ctx.strokeStyle=stageIndex===5?"#ffb45e":"#6dbbff";ctx.lineWidth=1;ctx.fillRect(x-8,y-24,radarW+16,radarH+32);ctx.strokeRect(x-8,y-24,radarW+16,radarH+32);ctx.fillStyle="#d9f7ff";ctx.font="700 8px ui-monospace,monospace";ctx.fillText(stageIndex===5?"LABORATORY DESTRUCTION MAP":"STATION DESTRUCTION MAP",x,y-10);
  for(const room of mapRooms){const rx=x+room.x/world.width*radarW,ry=y+room.y/world.height*radarH,rw=Math.max(2,room.w/world.width*radarW),rh=Math.max(2,room.h/world.height*radarH);ctx.fillStyle=room.label.includes("TRANSIT")?"rgba(95,210,240,.28)":"rgba(110,190,220,.18)";ctx.strokeStyle="rgba(145,235,255,.42)";ctx.fillRect(rx,ry,rw,rh);ctx.strokeRect(rx,ry,rw,rh);}
  const px=x+player.x/world.width*radarW,py=y+player.y/world.height*radarH;ctx.shadowColor="#fff";ctx.shadowBlur=8;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(px,py,3.5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle="#ff5f8f";for(const enemy of enemies){ctx.beginPath();ctx.arc(x+enemy.x/world.width*radarW,y+enemy.y/world.height*radarH,1.4,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle="#70ffe3";for(let i=0;i<civilians.length;i+=5){const alien=civilians[i];ctx.fillRect(x+alien.x/world.width*radarW-1,y+alien.y/world.height*radarH-1,2,2);}ctx.restore();
}
function drawAbilityStatus(){
  if(!running||stageTransition)return;const y=height-26,pulseReady=player.pulse<=0;ctx.save();ctx.textAlign="center";ctx.font="700 9px ui-monospace,monospace";ctx.fillStyle="rgba(2,8,14,.72)";ctx.strokeStyle="rgba(126,247,229,.28)";ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(width/2-150,y-17,300,25,12);ctx.fill();ctx.stroke();ctx.fillStyle="#a9bac2";ctx.fillText("SHIFT  DASH",width/2-76,y);ctx.fillStyle=pulseReady?"#8dffe9":"#71848d";ctx.fillText(pulseReady?"SPACE  PULSE READY":`SPACE  PULSE ${player.pulse.toFixed(1)}s`,width/2+57,y);ctx.restore();
}
function drawPauseOverlay(){if(!paused)return;ctx.save();ctx.fillStyle="rgba(0,3,8,.64)";ctx.fillRect(0,0,width,height);ctx.textAlign="center";ctx.fillStyle="#f3fffd";ctx.font="800 30px ui-sans-serif,system-ui";ctx.fillText("Gravity waits.",width/2,height/2-8);ctx.fillStyle="#8dffe9";ctx.font="700 10px ui-monospace,monospace";ctx.fillText("PRESS ESC TO CONTINUE",width/2,height/2+22);ctx.restore();}
function roomAtlasRegion(room){
  if(stageIndex===5){
    if(room.label.includes("CONTAINMENT")||room.label.includes("REACTOR"))return atlasRegions.labArchitecture.reactor;
    if(room.label.includes("SPECIMEN")||room.label.includes("BIO"))return atlasRegions.labArchitecture.specimen;
    if(room.label.includes("SECURITY")||room.label.includes("EVACUATION"))return atlasRegions.labArchitecture.security;
    return atlasRegions.labArchitecture.research;
  }
  if(room.label.includes("COMMAND"))return atlasRegions.stationArchitecture.command;
  if(room.label.includes("HABITAT")||room.label.includes("LIFE SUPPORT"))return atlasRegions.stationArchitecture.habitat;
  if(room.label.includes("MEDICAL"))return atlasRegions.stationArchitecture.medical;
  if(room.label.includes("CARGO"))return atlasRegions.stationArchitecture.cargo;
  if(room.label.includes("HANGAR")||room.label.includes("DOCKING"))return atlasRegions.stationArchitecture.hangar;
  if(room.label.includes("REACTOR"))return atlasRegions.stationArchitecture.reactor;
  if(room.label.includes("INDUSTRIAL"))return atlasRegions.stationArchitecture.industrial;
  return atlasRegions.stationArchitecture.security;
}
function drawRoomArtwork(room,p,w,h){
  const image=stageIndex===5?art.labArchitecture:art.stationArchitecture,region=roomAtlasRegion(room);
  if(!image.complete||!image.naturalWidth||!region)return;
  ctx.save();ctx.globalAlpha=.94;ctx.imageSmoothingEnabled=true;ctx.drawImage(image,...region,p.x,p.y,w,h);ctx.restore();
}
function structureAtlasRegion(part){
  if(stageIndex===5){
    if(part.label.includes("interceptor"))return[430,168,145,108];
    if(part.label.includes("pod"))return[1110,410,125,145];
    if(part.label.includes("console"))return[12,420,190,90];
    return[990,570,145,90];
  }
  if(part.label.includes("escape craft"))return[650,610,170,105];
  if(part.label.includes("reactor"))return[8,150,190,125];
  return[1030,280,120,80];
}
function drawStructureArtwork(part,p,w,h){
  if(part.label==="bulkhead"||part.label==="hull conduit")return false;
  const image=stageIndex===5?art.labMachinery:art.stationMachinery;if(!image.complete||!image.naturalWidth)return false;
  const [sx,sy,sw,sh]=structureAtlasRegion(part),scale=part.label.includes("interceptor")?1.85:1.35;
  ctx.save();ctx.globalAlpha=.96;ctx.drawImage(image,sx,sy,sw,sh,p.x-w*scale/2,p.y-h*scale/2,w*scale,h*scale);ctx.restore();return true;
}
function drawStageMap(c){
  if(stageIndex!==5&&stageIndex!==6)return;
  ctx.save();
  const deckTopLeft=screen({x:90,y:110},c),deckBottomRight=screen({x:world.width-90,y:world.height-110},c),deckW=deckBottomRight.x-deckTopLeft.x,deckH=deckBottomRight.y-deckTopLeft.y;
  ctx.fillStyle=stageIndex===5?"rgba(8,17,25,.82)":"rgba(6,13,24,.9)";ctx.strokeStyle=stageIndex===5?"rgba(255,180,94,.36)":"rgba(103,200,255,.42)";ctx.lineWidth=Math.max(2,7*c.zoom);ctx.beginPath();ctx.roundRect(deckTopLeft.x,deckTopLeft.y,deckW,deckH,Math.max(18,150*c.zoom));ctx.fill();ctx.stroke();
  const hub=mapRooms[0],hubCenter=screen({x:hub.x+hub.w/2,y:hub.y+hub.h/2},c);for(let i=1;i<(stageIndex===5?mapRooms.length:9);i++){const room=mapRooms[i],center=screen({x:room.x+room.w/2,y:room.y+room.h/2},c);ctx.strokeStyle=stageIndex===5?"#152a34":"#10283b";ctx.lineWidth=Math.max(28,170*c.zoom);ctx.beginPath();ctx.moveTo(hubCenter.x,hubCenter.y);ctx.lineTo(center.x,center.y);ctx.stroke();ctx.strokeStyle=stageIndex===5?"rgba(255,185,92,.28)":"rgba(103,200,255,.32)";ctx.lineWidth=Math.max(1,4*c.zoom);ctx.setLineDash([18*c.zoom,22*c.zoom]);ctx.stroke();ctx.setLineDash([]);}
  for(const room of mapRooms){
    const p=screen({x:room.x,y:room.y},c),w=room.w*c.zoom,h=room.h*c.zoom;
    if(room.destroyed){
      ctx.globalAlpha=.28;ctx.fillStyle="#04070b";ctx.fillRect(p.x,p.y,w,h);ctx.strokeStyle="rgba(255,102,68,.34)";ctx.lineWidth=Math.max(1,3*c.zoom);ctx.setLineDash([22*c.zoom,18*c.zoom]);ctx.strokeRect(p.x,p.y,w,h);ctx.setLineDash([]);
      ctx.globalAlpha=.5;ctx.fillStyle="#ff805a";ctx.font=`bold ${Math.max(8,12*c.zoom)}px ui-monospace,monospace`;ctx.fillText(`${room.label} · CONSUMED`,p.x+18*c.zoom,p.y+28*c.zoom);continue;
    }
    ctx.fillStyle=room.color;ctx.globalAlpha=.92;ctx.fillRect(p.x,p.y,w,h);
    drawRoomArtwork(room,p,w,h);
    if(stageIndex===6&&room.integrity<1){ctx.globalAlpha=(1-room.integrity)*.72;ctx.fillStyle="#020307";ctx.fillRect(p.x,p.y,w,h);ctx.globalAlpha=.82;ctx.strokeStyle="#ff7950";ctx.lineWidth=Math.max(1,5*c.zoom);for(let i=0;i<5;i++){const sx=p.x+w*seeded(i+Math.floor(room.x),251),sy=p.y+h*seeded(i+Math.floor(room.y),252);ctx.beginPath();ctx.moveTo(sx-w*.08,sy-h*.08);ctx.lineTo(sx,sy);ctx.lineTo(sx+w*.11,sy-h*.04);ctx.stroke();}}
    ctx.globalAlpha=.22;ctx.strokeStyle=stageIndex===5?"#ffcb84":"#7bcaff";ctx.lineWidth=1;
    const grid=Math.max(34,90*c.zoom);for(let x=p.x+grid;x<p.x+w;x+=grid){ctx.beginPath();ctx.moveTo(x,p.y);ctx.lineTo(x,p.y+h);ctx.stroke();}for(let y=p.y+grid;y<p.y+h;y+=grid){ctx.beginPath();ctx.moveTo(p.x,y);ctx.lineTo(p.x+w,y);ctx.stroke();}
    ctx.globalAlpha=.75;ctx.fillStyle="#d8f4ff";ctx.font=`bold ${Math.max(8,12*c.zoom)}px ui-monospace,monospace`;ctx.fillText(room.label,p.x+18*c.zoom,p.y+28*c.zoom);
    const pulse=.45+Math.sin(elapsed*5+room.x*.01)*.3;ctx.globalAlpha=pulse;ctx.fillStyle="#ff4e59";ctx.shadowColor="#ff3348";ctx.shadowBlur=15;ctx.beginPath();ctx.arc(p.x+w-22*c.zoom,p.y+22*c.zoom,Math.max(2,6*c.zoom),0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    ctx.globalAlpha=.8;ctx.strokeStyle=stageIndex===5?"#ffc15e":"#67c8ff";ctx.lineWidth=Math.max(1,2*c.zoom);
    if(room.label.includes("CONTAINMENT")){ctx.beginPath();ctx.arc(p.x+w*.5,p.y+h*.5,Math.min(w,h)*.22,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(p.x+w*.5,p.y+h*.5,Math.min(w,h)*.31,0,Math.PI*2);ctx.stroke();}
    if(room.label.includes("SPECIMEN")){for(let i=0;i<3;i++){const tx=p.x+w*(.25+i*.25),ty=p.y+h*.52,tw=Math.max(8,70*c.zoom),th=Math.max(14,170*c.zoom);ctx.fillStyle="rgba(85,245,220,.18)";ctx.fillRect(tx-tw/2,ty-th/2,tw,th);ctx.strokeRect(tx-tw/2,ty-th/2,tw,th);ctx.fillStyle="#92ffe6";ctx.beginPath();ctx.arc(tx,ty+Math.sin(elapsed+i)*th*.12,Math.max(2,10*c.zoom),0,Math.PI*2);ctx.fill();}}
    if(room.label.includes("COMMAND")||room.label.includes("ESCAPE CONTROL")){for(let i=0;i<4;i++){const sx=p.x+w*(.18+i*.21),sy=p.y+h*.3;ctx.fillStyle=i%2?"#ffb45e":"#62e8ff";ctx.fillRect(sx,sy,Math.max(12,95*c.zoom),Math.max(6,42*c.zoom));ctx.fillStyle="rgba(255,255,255,.7)";ctx.fillRect(sx+5*c.zoom,sy+7*c.zoom,Math.max(4,42*c.zoom),Math.max(1,3*c.zoom));}}
    if(room.label.includes("REACTOR")){const rx=p.x+w*.5,ry=p.y+h*.53,rr=Math.min(w,h)*.2;ctx.strokeStyle="#ff7a4d";ctx.lineWidth=Math.max(2,7*c.zoom);for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(rx,ry,rr*(.55+i*.24),elapsed*(i%2?1:-1),elapsed*(i%2?1:-1)+Math.PI*1.35);ctx.stroke();}}
    if(room.label.includes("EVACUATION")||room.label.includes("DOCKING")){ctx.fillStyle="#ffdc70";ctx.font=`bold ${Math.max(10,24*c.zoom)}px sans-serif`;ctx.textAlign="center";ctx.fillText("⇢  ⇢  ESCAPE  ⇢  ⇢",p.x+w*.5,p.y+h*.56);ctx.textAlign="start";}
    if(stageIndex===6){ctx.globalAlpha=.55;ctx.fillStyle="#9de8ff";for(let i=0;i<6;i++){ctx.fillRect(p.x+w*(.08+i*.16),p.y+8*c.zoom,Math.max(3,32*c.zoom),Math.max(2,8*c.zoom));}}
  }
  ctx.globalAlpha=1;
  for(const mark of damageMarks){const p=screen(mark,c),r=mark.r*c.zoom;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(mark.angle);const scorch=ctx.createRadialGradient(0,0,0,0,0,r);scorch.addColorStop(0,"rgba(0,0,0,.9)");scorch.addColorStop(.55,"rgba(55,20,18,.62)");scorch.addColorStop(1,"rgba(255,95,45,0)");ctx.fillStyle=scorch;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();if(art.destruction.complete&&art.destruction.naturalWidth){const variant=Math.abs(Math.floor(mark.angle*10))%4;ctx.globalAlpha=.9;ctx.drawImage(art.destruction,variant*100,220,100,115,-r,-r,r*2,r*2);}ctx.strokeStyle=mark.color;ctx.globalAlpha=.55;for(let i=0;i<5;i++){ctx.rotate(1.25);ctx.beginPath();ctx.moveTo(r*.2,0);ctx.lineTo(r*(.65+i*.06),Math.sin(i)*r*.22);ctx.stroke();}ctx.restore();}
  for(const part of structures){
    const p=screen(part,c),w=Math.max(2,part.w*c.zoom),h=Math.max(2,part.h*c.zoom);
    if(drawStructureArtwork(part,p,w,h))continue;
    ctx.shadowColor=part.color;ctx.shadowBlur=8;ctx.fillStyle="#17242c";ctx.strokeStyle=part.color;ctx.lineWidth=Math.max(1,2*c.zoom);ctx.fillRect(p.x-w/2,p.y-h/2,w,h);ctx.strokeRect(p.x-w/2,p.y-h/2,w,h);
    if(part.label!=="bulkhead"&&part.label!=="hull conduit"){ctx.fillStyle=part.color;ctx.globalAlpha=.75;ctx.fillRect(p.x-w*.3,p.y-h*.16,w*.6,h*.32);ctx.globalAlpha=1;}
  }
  ctx.shadowBlur=0;ctx.restore();
}
function drawSpeechBubble(x,y,text,alpha){
  ctx.save();ctx.globalAlpha=alpha;ctx.font="bold 9px ui-monospace,monospace";const w=Math.min(170,ctx.measureText(text).width+20),h=27;const bx=Math.max(6,Math.min(width-w-6,x-w/2)),by=Math.max(8,y-h-18);ctx.fillStyle="#fffdf2";ctx.strokeStyle="#111827";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,by,w,h,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-5,by+h);ctx.lineTo(x+2,by+h+9);ctx.lineTo(x+8,by+h);ctx.fill();ctx.stroke();ctx.fillStyle="#111827";ctx.textAlign="center";ctx.fillText(text,bx+w/2,by+17);ctx.restore();
}
function drawCivilians(c){
  let bubbles=0;
  for(const alien of civilians){const p=screen(alien,c),r=Math.max(4,Math.min(18,alien.radius*c.zoom));if(p.x<-40||p.x>width+40||p.y<-40||p.y>height+40)continue;const panic=Math.hypot(alien.x-player.x,alien.y-player.y)<850;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(alien.vy,alien.vx)+Math.PI/2);ctx.strokeStyle=alien.bodyColor;ctx.fillStyle=alien.bodyColor;ctx.lineWidth=Math.max(1,r*.18);
    if(art.characters.complete&&art.characters.naturalWidth){const row=alien.species%8,col=panic?1+Math.floor((alien.phase/1.8)%3):0,sx=84+col*48,sy=row*128+8;ctx.rotate(-(Math.atan2(alien.vy,alien.vx)+Math.PI/2));ctx.drawImage(art.characters,sx,sy,46,58,-r*1.15,-r*1.45,r*2.3,r*2.9);ctx.restore();if(panic&&alien.bubbleLife>0&&bubbles<3){drawSpeechBubble(p.x,p.y-r*1.5,alien.panicLine,Math.min(1,alien.bubbleLife*2));bubbles++;}continue;}
    if(alien.species===0){ctx.beginPath();ctx.ellipse(0,-r*.4,r*.56,r*.62,0,0,Math.PI*2);ctx.fill();}
    else if(alien.species===1){ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,rr=i%2?r*.7:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr-r*.35);}ctx.closePath();ctx.fill();}
    else if(alien.species===2){ctx.beginPath();ctx.arc(0,-r*.45,r*.55,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(-r*.55,-r*.5);ctx.quadraticCurveTo(-r*1.1,-r*1.5,-r*.45,-r*1.65);ctx.moveTo(r*.55,-r*.5);ctx.quadraticCurveTo(r*1.1,-r*1.5,r*.45,-r*1.65);ctx.stroke();}
    else {ctx.beginPath();ctx.ellipse(0,-r*.4,r*.72,r*.48,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(-r*.6,-r*.35);ctx.lineTo(-r*1.2,-r*.9);ctx.moveTo(r*.6,-r*.35);ctx.lineTo(r*1.2,-r*.9);ctx.stroke();}
    ctx.fillStyle="#081016";for(let eye=0;eye<alien.eyeCount;eye++){const ex=(eye-(alien.eyeCount-1)/2)*r*.28;ctx.beginPath();ctx.arc(ex,-r*.48,r*.09,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle=alien.bodyColor;ctx.beginPath();ctx.moveTo(0,r*.05);ctx.lineTo(0,r*.9);ctx.moveTo(0,r*.28);ctx.lineTo(-r*.7,r*.5+Math.sin(alien.phase)*r*.22);ctx.moveTo(0,r*.28);ctx.lineTo(r*.7,r*.5-Math.sin(alien.phase)*r*.22);ctx.moveTo(0,r*.9);ctx.lineTo(-r*.52,r*1.5);ctx.moveTo(0,r*.9);ctx.lineTo(r*.52,r*1.5);ctx.stroke();ctx.restore();
    if(panic&&alien.bubbleLife>0&&bubbles<3){drawSpeechBubble(p.x,p.y-r*1.5,alien.panicLine,Math.min(1,alien.bubbleLife*2));bubbles++;}
  }
}
function orbGradient(r,inner,outer){const g=ctx.createRadialGradient(-r*.3,-r*.35,0,0,0,r);g.addColorStop(0,"#fff");g.addColorStop(.2,inner);g.addColorStop(1,outer);return g;}
function drawObject(o,c){
  const p=screen(o,c);if(p.x<-90||p.x>width+90||p.y<-90||p.y>height+90)return;
  const s=stages[stageIndex],r=Math.max(2,Math.min(64,o.radius*c.zoom)),near=Math.hypot(o.x-player.x,o.y-player.y)<310;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(o.phase*.22);ctx.shadowColor=s.palette[2];ctx.shadowBlur=8+r*.35;ctx.lineCap="round";ctx.lineJoin="round";
  if(stageIndex===0){
    ctx.strokeStyle=s.palette[2];ctx.lineWidth=Math.max(1,r*.12);ctx.globalAlpha=.8;ctx.beginPath();for(let x=-r*1.7;x<=r*1.7;x+=r*.2)ctx.lineTo(x,Math.sin(x/r*4+o.phase)*r*.34);ctx.stroke();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(0,0,r*.34,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.34;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
  } else if(stageIndex===1){
    for(let i=0;i<3;i++){const a=i*2.094+o.phase,x=Math.cos(a)*r*.55,y=Math.sin(a)*r*.55;ctx.fillStyle=["#ff6fcf","#7c8dff","#75ffe4"][i];ctx.beginPath();ctx.arc(x,y,r*.38,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle="rgba(255,255,255,.55)";ctx.beginPath();ctx.arc(0,0,r*1.15,0,Math.PI*2);ctx.stroke();
  } else if(stageIndex===2){
    ctx.fillStyle=orbGradient(r,"#fff1a4",s.palette[1]);ctx.beginPath();ctx.arc(0,0,r*.52,0,Math.PI*2);ctx.fill();ctx.strokeStyle=s.palette[2];ctx.shadowBlur=4;
    for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*Math.PI/3+o.phase*.1);ctx.beginPath();ctx.ellipse(0,0,r*1.55,r*.48,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(Math.cos(o.phase+i)*r*1.35,Math.sin(o.phase+i)*r*.42,r*.13,0,Math.PI*2);ctx.fill();ctx.restore();}
  } else if(stageIndex===3){
    ctx.strokeStyle="rgba(255,205,229,.7)";ctx.lineWidth=Math.max(2,r*.18);ctx.beginPath();ctx.moveTo(-r*1.4,0);ctx.lineTo(-r*.5,-r*.52);ctx.lineTo(r*.36,r*.35);ctx.lineTo(r*1.3,-r*.25);ctx.stroke();
    for(const [x,y,k] of [[-1.4,0,0],[-.5,-.52,1],[.36,.35,2],[1.3,-.25,0]]){ctx.fillStyle=["#ff89bd","#8fffea","#ffe091"][k];ctx.beginPath();ctx.arc(x*r,y*r,r*.38,0,Math.PI*2);ctx.fill();}
  } else if(stageIndex===4){
    ctx.fillStyle="#17394a";ctx.strokeStyle=s.palette[2];ctx.lineWidth=1.5;ctx.fillRect(-r,-r*.7,r*2,r*1.4);ctx.strokeRect(-r,-r*.7,r*2,r*1.4);ctx.fillStyle="#8fffea";
    for(let i=-2;i<=2;i++){ctx.fillRect(i*r*.34-r*.08,-r*.28,r*.16,r*.56);ctx.fillRect(-r*1.28,i*r*.22-r*.04,r*.3,r*.08);ctx.fillRect(r*.98,i*r*.22-r*.04,r*.3,r*.08);}
  } else if(stageIndex===5){
    if(art.labMachinery.complete&&art.labMachinery.naturalWidth){const region=o.label.includes("specimen")||o.label.includes("bio")?[1100,410,125,145]:o.label.includes("reactor")?[770,555,175,95]:[1000,565,150,90];ctx.drawImage(art.labMachinery,...region,-r*1.4,-r*1.15,r*2.8,r*2.3);}
    else {ctx.fillStyle="#213342";ctx.strokeStyle="#ffb45e";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-r,-r*.62,r*2,r*1.24,r*.18);ctx.fill();ctx.stroke();ctx.fillStyle="#7fffee";ctx.fillRect(-r*.65,-r*.3,r*1.1,r*.34);}
  } else if(stageIndex===6){
    if(art.stationMachinery.complete&&art.stationMachinery.naturalWidth){const region=o.label.includes("escape")?[635,600,175,110]:o.label.includes("reactor")?[10,145,190,125]:o.label.includes("cargo")?[1060,340,165,100]:[650,350,160,95];ctx.drawImage(art.stationMachinery,...region,-r*1.55,-r*1.1,r*3.1,r*2.2);}
    else {ctx.fillStyle="#20364f";ctx.strokeStyle="#79c7ff";ctx.lineWidth=2;ctx.fillRect(-r*.9,-r*.38,r*1.8,r*.76);ctx.strokeRect(-r*.9,-r*.38,r*1.8,r*.76);ctx.fillStyle="#8fffea";for(let i=-2;i<=2;i++)ctx.fillRect(i*r*.3-r*.06,-r*.18,r*.12,r*.36);ctx.fillStyle="#ff9a61";ctx.beginPath();ctx.moveTo(-r*.9,-r*.24);ctx.lineTo(-r*1.45,0);ctx.lineTo(-r*.9,r*.24);ctx.fill();}
  } else if(stageIndex===7){
    if(o.label==="moon"){ctx.fillStyle=orbGradient(r,"#eef5ff","#4e6386");ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.fillStyle="rgba(20,30,50,.25)";ctx.beginPath();ctx.arc(-r*.25,r*.2,r*.22,0,Math.PI*2);ctx.fill();}
    else {ctx.fillStyle="#75b9ff";ctx.strokeStyle="#d7f1ff";ctx.beginPath();ctx.moveTo(r*1.35,0);ctx.lineTo(-r*.8,-r*.6);ctx.lineTo(-r*.42,0);ctx.lineTo(-r*.8,r*.6);ctx.closePath();ctx.fill();ctx.stroke();}
  } else if(stageIndex===8){
    if(o.label==="gas giant"){ctx.fillStyle=orbGradient(r,"#fff1ba","#ad542a");ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.strokeStyle="rgba(255,235,185,.7)";for(let y=-.5;y<=.5;y+=.33){ctx.beginPath();ctx.ellipse(0,y*r,r*.9,r*.12,0,0,Math.PI*2);ctx.stroke();}}
    else {ctx.fillStyle=orbGradient(r,"#fff","#ff7a1f");ctx.beginPath();ctx.arc(0,0,r*.72,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#ffd36a";for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(r*.7,0);ctx.lineTo(r*1.35,0);ctx.stroke();}}
  } else {
    ctx.save();ctx.scale(1,.48);for(let arm=0;arm<3;arm++){ctx.rotate(Math.PI*2/3);ctx.strokeStyle=arm===0?"#f0bcff":"rgba(130,194,255,.65)";ctx.lineWidth=Math.max(1,r*.17);ctx.beginPath();for(let t=0;t<Math.PI*2.6;t+=.16){const rr=r*.12+t*r*.18;ctx.lineTo(Math.cos(t)*rr,Math.sin(t)*rr);}ctx.stroke();}ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(0,0,r*.32,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  ctx.shadowBlur=0;
  if(near){ctx.globalAlpha=.7;ctx.fillStyle="#eafcff";ctx.font="bold 8px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText(o.label.toUpperCase(),0,r+13);}
  ctx.restore();
}
function drawEnemy(enemy,c){const p=screen(enemy,c);if(p.x<-80||p.x>width+80||p.y<-80||p.y>height+80)return;const r=Math.max(3,Math.min(64,enemy.radius*c.zoom)),dominates=player.mass>enemy.mass*1.18,near=Math.hypot(enemy.x-player.x,enemy.y-player.y)<420;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(enemy.phase);
  ctx.shadowColor=enemy.color;ctx.shadowBlur=18;ctx.strokeStyle=enemy.color;ctx.fillStyle=dominates?"rgba(8,16,24,.84)":enemy.color;ctx.lineWidth=2;
  if((stageIndex===5||stageIndex===6)&&art.characters.complete&&art.characters.naturalWidth){const drone=enemy.label.includes("sentry")||stageIndex===6,[sx,sy,sw,sh]=drone?[1110,0,120,108]:[780,0,120,112];ctx.drawImage(art.characters,sx,sy,sw,sh,-r*1.35,-r*1.35,r*2.7,r*2.7);ctx.shadowBlur=0;ctx.rotate(-enemy.phase);if(near){ctx.fillStyle=dominates?"#85f7e4":"#ffcfda";ctx.font="bold 9px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText(`${dominates?"EDIBLE":"THREAT"} · ${enemy.label.toUpperCase()}`,0,r+17);}ctx.restore();return;}
  if(enemy.behavior==="rival"){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();for(let i=0;i<3;i++){ctx.rotate(2.1);ctx.beginPath();ctx.ellipse(0,0,r*2.1,r*.38,0,0,Math.PI*2);ctx.stroke();}}
  else {ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,rr=i%2?r*.65:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*.28,0,Math.PI*2);ctx.fillStyle="#fff";ctx.fill();}
  ctx.shadowBlur=0;if(near){ctx.fillStyle=dominates?"#85f7e4":"#ffcfda";ctx.font="bold 9px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText(`${dominates?"EDIBLE":"THREAT"} · ${enemy.label.toUpperCase()}`,0,r+17);}ctx.restore();}
function drawProjectiles(c){for(const shot of projectiles){const p=screen(shot,c);ctx.fillStyle=shot.color;ctx.shadowColor=shot.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,shot.radius*c.zoom,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}}
function drawAntimatterLasers(c){
  if(stageIndex!==4)return;ctx.save();ctx.lineCap="butt";
  for(const laser of antimatterLasers){const start=screen(laser,c),end=screen({x:laser.x+Math.cos(laser.angle)*laser.length,y:laser.y+Math.sin(laser.angle)*laser.length},c),warning=laser.state==="warning",firing=laser.state==="firing";if(!warning&&!firing)continue;const pulse=warning?.18+.18*(.5+.5*Math.sin(elapsed*(laser.timer<.65?28:11))):1;ctx.globalAlpha=firing?1:pulse;ctx.strokeStyle=firing?"#fff4ef":"#ff2149";ctx.shadowColor="#ff153f";ctx.shadowBlur=firing?34:18;ctx.lineWidth=(firing?laser.width:laser.width*1.35)*c.zoom;ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.lineTo(end.x,end.y);ctx.stroke();ctx.globalAlpha=firing?.95:.78;ctx.strokeStyle=firing?"#ff1747":"#ff6480";ctx.shadowBlur=0;ctx.lineWidth=Math.max(2,(firing?10:2)*c.zoom);ctx.setLineDash(warning?[16*c.zoom,12*c.zoom]:[]);ctx.stroke();ctx.setLineDash([]);if(warning){const mid={x:(start.x+end.x)/2,y:(start.y+end.y)/2};ctx.globalAlpha=1;ctx.fillStyle="#ff3155";ctx.font="900 11px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText(`ANTIMATTER DISCHARGE · ${Math.max(0,laser.timer).toFixed(1)}s`,mid.x,mid.y-18);}}
  ctx.restore();
}
function drawEffects(c){for(const effect of effects){const p=screen(effect,c),progress=1-effect.life/effect.max,r=(effect.kind==="pulse"?effect.range*progress:effect.r+progress*42)*c.zoom;ctx.strokeStyle=effect.color;ctx.globalAlpha=effect.life/effect.max;ctx.lineWidth=effect.kind==="pulse"?Math.max(2,7*(1-progress)):2;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.stroke();for(let i=0;i<(effect.kind==="pulse"?16:7);i++){const a=i*.897+progress*2.5;ctx.fillStyle=effect.color;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,effect.kind==="pulse"?1.5:2.2,0,Math.PI*2);ctx.fill();}}ctx.globalAlpha=1;}
function drawPlayer(c){const p=screen(player,c),r=playerScreenRadius(c)*(1+cameraKick*.08);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(player.angle);
  const speed=Math.hypot(player.vx,player.vy),trailStrength=Math.min(1,speed/520)*(player.dash>0?1:.38);if(trailStrength>.08){const nx=player.vx/(speed||1),ny=player.vy/(speed||1);ctx.save();ctx.rotate(-player.angle);for(let i=1;i<=5;i++){ctx.globalAlpha=trailStrength*(.2-i*.028);ctx.strokeStyle=i%2?"#76f6e2":"#ff9a58";ctx.lineWidth=Math.max(1,r*(.28-i*.025));ctx.beginPath();ctx.ellipse(-nx*r*i*1.25,-ny*r*i*1.25,r*(1.35-i*.08),r*(.42-i*.025),Math.atan2(ny,nx),0,Math.PI*2);ctx.stroke();}ctx.restore();}
  const glow=ctx.createRadialGradient(0,0,r*.7,0,0,r*3.6);glow.addColorStop(0,"rgba(0,0,0,0)");glow.addColorStop(.25,"rgba(80,220,255,.5)");glow.addColorStop(.48,"rgba(255,181,86,.28)");glow.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=glow;ctx.beginPath();ctx.arc(0,0,r*3.6,0,Math.PI*2);ctx.fill();
  ctx.scale(1.8,.55);const disk=ctx.createRadialGradient(0,0,r*.35,0,0,r*2);disk.addColorStop(0,"#fff");disk.addColorStop(.15,"#75f6e1");disk.addColorStop(.45,"#ffab59");disk.addColorStop(1,"rgba(255,90,30,0)");ctx.fillStyle=disk;ctx.beginPath();ctx.arc(0,0,r*2,0,Math.PI*2);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(p.x,p.y);ctx.fillStyle="#000";ctx.shadowColor="#8affea";ctx.shadowBlur=13;ctx.beginPath();ctx.arc(0,0,r*.82,0,Math.PI*2);ctx.fill();ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=1;ctx.stroke();if(player.pulse>0){ctx.shadowBlur=0;ctx.strokeStyle="rgba(145,255,238,.65)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r*1.42,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-player.pulse/3.2));ctx.stroke();}ctx.restore();}
function drawScaleVeil(){
  let alpha=0;
  if(stageTransition){const progress=1-transitionTimer/2.35;alpha=Math.max(0,Math.min(1,(progress-.72)/.28));ctx.save();ctx.translate(width/2,height/2);ctx.globalAlpha=Math.sin(progress*Math.PI)*.42;ctx.lineCap="round";for(let i=0;i<52;i++){const a=i/52*Math.PI*2+seeded(i,130)*.08,inner=(80+seeded(i,131)*180)*(1-progress*.65),outer=inner+60+progress*420;ctx.strokeStyle=i%4===0?"#fff":stages[stageIndex].palette[2];ctx.lineWidth=.6+seeded(i,132)*2.4;ctx.beginPath();ctx.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);ctx.lineTo(Math.cos(a)*outer,Math.sin(a)*outer);ctx.stroke();}ctx.restore();}
  else if(scaleVeilTimer>0)alpha=Math.max(0,Math.min(1,scaleVeilTimer/.72));
  if(alpha<=0)return;
  const glow=ctx.createRadialGradient(width/2,height/2,0,width/2,height/2,Math.max(width,height)*.72);
  glow.addColorStop(0,`rgba(215,255,250,${alpha*.96})`);glow.addColorStop(.2,`rgba(76,190,210,${alpha*.88})`);glow.addColorStop(.62,`rgba(3,10,19,${alpha*.98})`);glow.addColorStop(1,`rgba(0,2,7,${alpha})`);
  ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
}
function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";ctx.shadowBlur=0;ctx.clearRect(0,0,width,height);const c=camera();drawBackdrop(stages[stageIndex],c);drawScaleRoutes(c);drawStageMap(c);for(const o of objects)drawObject(o,c);drawCivilians(c);for(const enemy of enemies)drawEnemy(enemy,c);drawProjectiles(c);drawAntimatterLasers(c);drawEffects(c);drawPlayer(c);drawEdgeSignals(c);drawMomentum();drawMapRadar();drawAbilityStatus();if(player.hit>0){ctx.fillStyle=`rgba(255,50,80,${Math.min(.7,player.hit*.18)})`;ctx.fillRect(0,0,width,height);}drawScaleVeil();drawPauseOverlay();}
function frame(now){const dt=Math.min(.033,(now-last)/1000||0);last=now;if(running&&!paused)update(dt);draw();requestAnimationFrame(frame);}

addEventListener("resize",resize);addEventListener("keydown",e=>{if(e.key==="Escape"&&running){paused=!paused;keys.clear();e.preventDefault();return;}keys.add(e.key.toLowerCase());if(e.code==="Space"&&!e.repeat)triggerGravityPulse();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e.key.toLowerCase()))e.preventDefault();});addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
beginOriginButton.addEventListener("click",begin);playAllOriginButton.addEventListener("click",()=>{selectedStartStage=0;begin();});levelMenuButton.addEventListener("click",showLevelMenu);document.querySelector("#replayOrigin").addEventListener("click",showLevelMenu);
originAudioButton.addEventListener("click",()=>{musicEnabled=!musicEnabled;syncOriginMusic();});
resize();renderLevelSelect();reset();syncOriginMusic();draw();requestAnimationFrame(frame);
