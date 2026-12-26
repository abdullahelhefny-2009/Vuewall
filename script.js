const wallpapers = [
  {title:"Violet Flow",category:"Abstract",style:"linear-gradient(145deg,#1a103f 0%,#6541ed 48%,#f36b9b 100%)"},
  {title:"Liquid Bloom",category:"Liquid Glass",style:"radial-gradient(ellipse at 25% 25%,#f7b8d1 0 8%,transparent 38%),radial-gradient(ellipse at 75% 65%,#8e78ff 0 15%,transparent 48%),linear-gradient(145deg,#21174d,#7760d9)"},
  {title:"After Dark",category:"AMOLED",style:"radial-gradient(ellipse at 50% 40%,#39305e 0,transparent 42%),linear-gradient(160deg,#080810,#171329)"},
  {title:"Soft Geometry",category:"Minimal",style:"linear-gradient(135deg,#f7b7ca 0 35%,#f7e9ee 35% 60%,#8170e8 60%)"},
  {title:"Quiet Peaks",category:"Nature",style:"linear-gradient(180deg,#b7b5fa 0%,#f4b6cb 48%,#33305d 49%,#15152d 100%)"},
  {title:"Chrome Dreams",category:"Abstract",style:"radial-gradient(ellipse at 35% 35%,#fff 0,#b9aaff 12%,transparent 35%),linear-gradient(140deg,#33216c,#ee6c9d)"},
  {title:"Glass Orbit",category:"Liquid Glass",style:"radial-gradient(ellipse at 60% 30%,#f7c9e1 0 12%,transparent 35%),radial-gradient(ellipse at 35% 70%,#8875ff 0 20%,transparent 48%),#201747"},
  {title:"Blackout",category:"AMOLED",style:"radial-gradient(circle at 50% 50%,#4a397e 0 2%,#151027 3% 17%,#050509 18% 100%)"}
];
const gallery=document.getElementById("gallery"), search=document.getElementById("searchInput"), empty=document.getElementById("emptyState");
let activeCategory="All";
function render(){
 const q=search.value.toLowerCase();
 const list=wallpapers.filter(w=>(activeCategory==="All"||w.category===activeCategory)&&(w.title+" "+w.category).toLowerCase().includes(q));
 gallery.innerHTML="";
 list.forEach((w,i)=>{
  const card=document.createElement("article");card.className="wall-card";
  card.innerHTML=`<div class="wall-art" style="background:${w.style}"><span class="wall-open">Preview ↗</span></div><div class="wall-title">${w.title}</div><div class="wall-meta">${w.category} · Demo artwork</div>`;
  card.addEventListener("click",()=>preview(w));gallery.appendChild(card);
 });
 empty.classList.toggle("hidden",list.length>0);
}
function preview(w){
 const modal=document.getElementById("previewModal"), art=document.getElementById("previewArt");
 art.style.background=w.style;
 document.getElementById("previewTitle").textContent=w.title;
 document.getElementById("previewCategory").textContent=w.category+" · Demo artwork";
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6541ed"/><stop offset="1" stop-color="#f35c91"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" fill="white" font-family="Arial" font-size="100" text-anchor="middle" opacity=".8">VUEWALL</text></svg>`;
 document.getElementById("downloadBtn").href=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
 modal.classList.remove("hidden");
}
document.getElementById("closeModal").onclick=()=>document.getElementById("previewModal").classList.add("hidden");
document.getElementById("previewModal").addEventListener("click",e=>{if(e.target.id==="previewModal")e.currentTarget.classList.add("hidden")});
document.getElementById("categoryFilters").addEventListener("click",e=>{
 const b=e.target.closest("button[data-category]");if(!b)return;
 activeCategory=b.dataset.category;
 document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));render();
});
search.addEventListener("input",render);
document.getElementById("year").textContent=new Date().getFullYear();
render();
