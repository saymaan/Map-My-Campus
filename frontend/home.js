// ====== Graph Data ======
const graph = {
  // Building 1
  "Canteen": ["Gymkhana", "OutsideB1_GroundRight"],
  "Gymkhana": ["Canteen", "Lab1_ThirdFloor"],
  "Lab1_ThirdFloor": ["Gymkhana", "Lab2_ThirdFloor", "StairsDown_B1"],
  "Lab2_ThirdFloor": ["Lab1_ThirdFloor", "Lab3_ThirdFloor", "StairsDown_B1"],
  "Lab3_ThirdFloor": ["Lab2_ThirdFloor", "Lab4_ThirdFloor", "StairsDown_B1"],
  "Lab4_ThirdFloor": ["Lab3_ThirdFloor", "Lab5_ThirdFloor", "StairsDown_B1"],
  "Lab5_ThirdFloor": ["Lab4_ThirdFloor", "StairsDown_B1"],
  "StairsDown_B1": ["Lab1_ThirdFloor","Lab2_ThirdFloor","Lab3_ThirdFloor","Lab4_ThirdFloor","Lab5_ThirdFloor","OutsideB1_Ground"],
  "OutsideB1_Ground": ["StairsDown_B1", "OutsideB1_StraightRight"],
  "OutsideB1_StraightRight": ["OutsideB1_Ground", "Building2_Entrance"],
  "OutsideB1_GroundRight": ["Canteen"],

  // Building 2
  "Building2_Entrance": ["OutsideB1_StraightRight", "Class33_ThirdFloor"],
  "Class33_ThirdFloor": ["Building2_Entrance", "Class34_ThirdFloor"],
  "Class34_ThirdFloor": ["Class33_ThirdFloor", "Lab7_FourthFloor"],
  "Lab7_FourthFloor": ["Class34_ThirdFloor", "Library_ThirdFloor"],
  "Library_ThirdFloor": ["Lab7_FourthFloor", "StairsDown_B2"],
  "StairsDown_B2": ["Library_ThirdFloor", "OutsideB2_Ground"],
  "OutsideB2_Ground": ["StairsDown_B2", "OutsideB3_Ground"],

  // Building 3
  "OutsideB3_Ground": ["OutsideB2_Ground", "ChemistryLab_GroundFloor"],
  "ChemistryLab_GroundFloor": ["OutsideB3_Ground", "PhysicsLab_FirstFloor"],
  "PhysicsLab_FirstFloor": ["ChemistryLab_GroundFloor", "BiologyLab_SecondFloor"],
  "BiologyLab_SecondFloor": ["PhysicsLab_FirstFloor", "Lab8_ThirdFloor"],
  "Lab8_ThirdFloor": ["BiologyLab_SecondFloor", "StairsDown_B3"],
  "StairsDown_B3": ["Lab8_ThirdFloor", "OutsideB3_Ground"]
};

// ====== Directions (improved English) ======
const directions = {
  // Building 1
  "Gymkhana>Lab1_ThirdFloor": "Go upstairs to the lab floor.",
  "Lab1_ThirdFloor>Lab2_ThirdFloor": "Walk across the hall to Lab 2.",
  "Lab2_ThirdFloor>Lab3_ThirdFloor": "Continue straight to Lab 3.",
  "Lab3_ThirdFloor>Lab4_ThirdFloor": "Continue straight to Lab 4.",
  "Lab4_ThirdFloor>Lab5_ThirdFloor": "Continue straight to Lab 5.",
  "Lab1_ThirdFloor>StairsDown_B1": "Take the stairs down.",
  "Lab2_ThirdFloor>StairsDown_B1": "Take the stairs down.",
  "Lab3_ThirdFloor>StairsDown_B1": "Take the stairs down.",
  "Lab4_ThirdFloor>StairsDown_B1": "Take the stairs down.",
  "Lab5_ThirdFloor>StairsDown_B1": "Take the stairs down.",
  "StairsDown_B1>OutsideB1_Ground": "Exit Building 1 and walk straight.",

  // Outside to Building 2
  "OutsideB1_Ground>OutsideB1_StraightRight": "Walk straight ahead.",
  "OutsideB1_StraightRight>Building2_Entrance": "Turn left and enter Building 2.",

  // Building 2
  "Building2_Entrance>Class33_ThirdFloor": "Go upstairs to the third floor.",
  "Class33_ThirdFloor>Class34_ThirdFloor": "Walk down the hall to Class 34.",
  "Class34_ThirdFloor>Lab7_FourthFloor": "Go upstairs to the fourth floor.",
  "Lab7_FourthFloor>Library_ThirdFloor": "Go left and then down the stairs to the library.",
  "Library_ThirdFloor>StairsDown_B2": "Take the stairs down.",
  "StairsDown_B2>OutsideB2_Ground": "Exit Building 2 and walk straight.",

  // Outside between B2 and B3
  "OutsideB2_Ground>OutsideB3_Ground": "Walk straight towards Building 3.",
  "OutsideB3_Ground>ChemistryLab_GroundFloor": "Enter Building 3 on the ground floor.",

  // Building 3
  "ChemistryLab_GroundFloor>PhysicsLab_FirstFloor": "Go upstairs to the first floor.",
  "PhysicsLab_FirstFloor>BiologyLab_SecondFloor": "Go upstairs to the second floor.",
  "BiologyLab_SecondFloor>Lab8_ThirdFloor": "Go upstairs to the third floor.",
  "Lab8_ThirdFloor>StairsDown_B3": "Take the stairs down.",
  "StairsDown_B3>OutsideB3_Ground": "Exit Building 3 and walk straight."
};

// ====== BFS ======
function findPath(graph, start, end){
  let queue = [[start]];
  let visited = new Set();
  while(queue.length){
    const path = queue.shift();
    const node = path[path.length - 1];
    if(node === end) return path;
    if(!visited.has(node)){
      visited.add(node);
      for(const nb of graph[node] || []){
        queue.push([...path, nb]);
      }
    }
  }
  return null;
}

// ====== Visible Places ======
const visiblePlaces = new Set([
  "Canteen","Gymkhana",
  "Lab1_ThirdFloor","Lab2_ThirdFloor","Lab3_ThirdFloor","Lab4_ThirdFloor","Lab5_ThirdFloor",
  "Class33_ThirdFloor","Class34_ThirdFloor","Lab7_FourthFloor","Library_ThirdFloor",
  "ChemistryLab_GroundFloor","PhysicsLab_FirstFloor","BiologyLab_SecondFloor","Lab8_ThirdFloor"
]);

// ====== SVG Mapping ======
const svgMapping = {
  "Canteen":"rect_Canteen",
  "Gymkhana":"rect_Gymkhana",
  "Lab1_ThirdFloor":"rect_Lab1",
  "Lab2_ThirdFloor":"rect_Lab2",
  "Lab3_ThirdFloor":"rect_Lab3",
  "Lab4_ThirdFloor":"rect_Lab4",
  "Lab5_ThirdFloor":"rect_Lab5",
  "StairsDown_B1":"rect_Stairs1",
  "OutsideB1_Ground":"rect_OutsideB1",
  "OutsideB1_StraightRight":"rect_OutsideB1Right",
  "Building2_Entrance":"rect_B2Entrance",
  "Class33_ThirdFloor":"rect_Class33",
  "Class34_ThirdFloor":"rect_Class34",
  "Lab7_FourthFloor":"rect_Lab7",
  "Library_ThirdFloor":"rect_Library",
  "StairsDown_B2":"rect_Stairs2",
  "OutsideB2_Ground":"rect_OutsideB2",
  "OutsideB3_Ground":"rect_OutsideB3",
  "ChemistryLab_GroundFloor":"rect_Chem",
  "PhysicsLab_FirstFloor":"rect_Physics",
  "BiologyLab_SecondFloor":"rect_Biology",
  "Lab8_ThirdFloor":"rect_Lab8",
  "StairsDown_B3":"rect_Stairs3"
};

// ====== Pretty Name ======
function prettyName(node){
  if(!node) return node;
  let s = node.replace(/_ThirdFloor|_FourthFloor|_GroundFloor|_FirstFloor|_SecondFloor/g,'');
  s = s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g,' ');
  return s;
}

// ====== Map Highlight ======
function resetMapHighlights(){
  document.querySelectorAll("rect").forEach(r => r.setAttribute("fill-opacity","1"));
  document.querySelectorAll("line").forEach(l => l.setAttribute("stroke","gray"));
}
function mapNodeToBuildingSimple(node){
  if(!node) return null;
  if(node==="Canteen"||node==="Gymkhana"||node.startsWith("Lab")&&node.includes("_ThirdFloor")) return "Building1";
  if(node.startsWith("Class")||node.includes("Lab7")||node.includes("Library")||node==="Building2_Entrance") return "Building2";
  if(node.includes("Chemistry")||node.includes("Physics")||node.includes("Biology")||node.includes("Lab8")) return "Building3";
  if(node.startsWith("OutsideB1")) return "Building1";
  if(node.startsWith("OutsideB2")) return "Building2";
  if(node.startsWith("OutsideB3")) return "Building3";
  return null;
}
function highlightRoute(fullPath){
  resetMapHighlights();
  fullPath.forEach(node=>{
    const rectId=svgMapping[node];
    if(rectId){
      const rect=document.getElementById(rectId);
      if(rect) rect.setAttribute("fill-opacity","0.6");
    }
  });
  for(let i=0;i<fullPath.length-1;i++){
    const b1=mapNodeToBuildingSimple(fullPath[i]);
    const b2=mapNodeToBuildingSimple(fullPath[i+1]);
    if(b1&&b2&&b1!==b2){
      const line=document.getElementById(`line-${b1}-${b2}`)||document.getElementById(`line-${b2}-${b1}`);
      if(line) line.setAttribute("stroke","red");
    }
  }
}

// ====== Dropdowns ======
function populateDropdowns(){
  const fromSelect=document.getElementById("fromSelect");
  const toSelect=document.getElementById("toSelect");
  fromSelect.innerHTML=""; toSelect.innerHTML="";
  const list=Array.from(visiblePlaces).sort((a,b)=> prettyName(a).localeCompare(prettyName(b)));
  list.forEach(loc=>{
    const o1=document.createElement("option"); o1.value=loc; o1.textContent=prettyName(loc); fromSelect.appendChild(o1);
    const o2=document.createElement("option"); o2.value=loc; o2.textContent=prettyName(loc); toSelect.appendChild(o2);
  });
}
populateDropdowns();

// ====== Steps Compression ======
function buildVisibleSteps(fullPath){
  const indices=fullPath.map((n,i)=>visiblePlaces.has(n)?i:-1).filter(i=>i>=0);
  if(indices.length<=1) return [];

  const steps=[];
  for(let k=0;k<indices.length-1;k++){
    const startIdx=indices[k], endIdx=indices[k+1];
    const raw=[];
    for(let m=startIdx;m<endIdx;m++){
      const key=`${fullPath[m]}>${fullPath[m+1]}`;
      raw.push(directions[key]||`Go from ${prettyName(fullPath[m])} to ${prettyName(fullPath[m+1])}.`);
    }

    // === Compression ===
    let merged=[]; let upCount=0, downCount=0;
    raw.forEach(instr=>{
      if(instr.includes("Go upstairs")){
        upCount++;
      }else if(instr.includes("Take the stairs down")){
        downCount++;
      }else{
        if(upCount>0){ merged.push(`Go upstairs to the ${ordinalFloor(upCount)} floor.`); upCount=0; }
        if(downCount>0){ merged.push("Go downstairs to the ground floor."); downCount=0; }
        merged.push(instr);
      }
    });
    if(upCount>0) merged.push(`Go upstairs to the ${ordinalFloor(upCount)} floor.`);
    if(downCount>0) merged.push("Go downstairs to the ground floor.");

    const uniq=[...new Set(merged)].join(" ");
    steps.push({from:prettyName(fullPath[startIdx]),to:prettyName(fullPath[endIdx]),instruction:uniq});
  }
  return steps;
}
function ordinalFloor(num){
  if(num===1) return "first";
  if(num===2) return "second";
  if(num===3) return "third";
  if(num===4) return "fourth";
  return `${num}th`;
}

// ====== Route Button ======
document.getElementById("routeBtn").addEventListener("click", ()=>{
  const from=document.getElementById("fromSelect").value;
  const to=document.getElementById("toSelect").value;
  if(!from||!to){
    document.getElementById("routeOutput").innerHTML="Please select both a starting and destination location.";
    return;
  }
  const fullPath=findPath(graph,from,to);
  const outputEl=document.getElementById("routeOutput");
  if(!fullPath){ outputEl.innerHTML="⚠️ No path found!"; resetMapHighlights(); return; }
  const visibleSteps=buildVisibleSteps(fullPath);
  if(visibleSteps.length===0){
    outputEl.innerHTML=`You are already at ${prettyName(from)}.`;
  }else{
    outputEl.innerHTML=visibleSteps.map(s=>`<b>${s.from} → ${s.to}</b>: ${s.instruction}`).join("<br>");
  }
  highlightRoute(fullPath);
});

// ====== Buildings List ======
const buildings=[{name:"Building 1",rooms:[
  {name:"Canteen",icon:"fa-utensils",floor:"Ground Floor"},
  {name:"Gymkhana",icon:"fa-dumbbell",floor:"First Floor"},
  {name:"Lab1_ThirdFloor",icon:"fa-flask",floor:"Third Floor"},
  {name:"Lab2_ThirdFloor",icon:"fa-flask",floor:"Third Floor"},
  {name:"Lab3_ThirdFloor",icon:"fa-flask",floor:"Third Floor"},
  {name:"Lab4_ThirdFloor",icon:"fa-flask",floor:"Third Floor"},
  {name:"Lab5_ThirdFloor",icon:"fa-flask",floor:"Third Floor"}]},
{name:"Building 2",rooms:[
  {name:"Class33_ThirdFloor",icon:"fa-chalkboard-user",floor:"Third Floor"},
  {name:"Class34_ThirdFloor",icon:"fa-chalkboard-user",floor:"Third Floor"},
  {name:"Library_ThirdFloor",icon:"fa-book",floor:"Third Floor Section"},
  {name:"Lab7_FourthFloor",icon:"fa-flask",floor:"Fourth Floor"}]},
{name:"Building 3",rooms:[
  {name:"ChemistryLab_GroundFloor",icon:"fa-flask",floor:"Ground Floor"},
  {name:"PhysicsLab_FirstFloor",icon:"fa-flask",floor:"First Floor"},
  {name:"BiologyLab_SecondFloor",icon:"fa-flask",floor:"Second Floor"},
  {name:"Lab8_ThirdFloor",icon:"fa-flask",floor:"Third Floor"}]}];
function renderBuildings(data){
  const container=document.getElementById("features"); container.innerHTML="";
  data.forEach(b=>{
    const card=document.createElement("div"); card.classList.add("feature-card");
    card.innerHTML=`<h3><i class="fa-solid fa-building"></i> ${b.name}</h3><ul>${b.rooms.map(r=>`<li><i class="fa-solid ${r.icon}"></i> ${prettyName(r.name)} (${r.floor})</li>`).join("")}</ul>`;
    container.appendChild(card);
  });
}
renderBuildings(buildings);

// ====== Search ======
document.getElementById("roomSearch").addEventListener("input", e=>{
  const query=e.target.value.toLowerCase();
  const filtered=buildings.map(b=>({...b,rooms:b.rooms.filter(r=>prettyName(r.name).toLowerCase().includes(query))})).filter(b=>b.rooms.length>0);
  renderBuildings(filtered.length>0?filtered:buildings);
});

// ====== Logout & Modals ======
document.getElementById("logoutBtn").addEventListener("click", ()=>{
  localStorage.removeItem("mmc_user_email");
  window.location.href="index.html";
});
function openModal(id){document.getElementById(id).style.display="flex";}
function closeModal(id){document.getElementById(id).style.display="none";}
document.getElementById("openLibrary").addEventListener("click",()=>openModal("libraryModal"));
document.getElementById("openLabs").addEventListener("click",()=>openModal("labsModal"));
document.querySelectorAll(".close").forEach(btn=>btn.addEventListener("click",e=>closeModal(e.target.dataset.close)));
window.addEventListener("click",e=>{if(e.target.classList.contains("modal"))e.target.style.display="none";});
