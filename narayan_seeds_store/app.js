const DB={products:"ns_products_v2",bills:"ns_bills_v2"};
function read(key){try{return JSON.parse(localStorage.getItem(key)||"[]")}catch(e){return []}}
function write(key,value){localStorage.setItem(key,JSON.stringify(value))}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}
function todayKey(date=new Date()){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0")}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function dateText(d){return new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}
function setupCommon(){const el=document.getElementById("today");if(el)el.textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
function seedProducts(){let p=read(DB.products);if(!p.length){p=[{id:"p1",name:"Paddy Seed",price:65,unit:"kg"},{id:"p2",name:"Wheat Seed",price:48,unit:"kg"},{id:"p3",name:"Mustard Seed",price:110,unit:"kg"}];write(DB.products,p)}}
function statusClass(s){return s==="Unpaid"?"unpaid":s==="Partially Paid"?"partial":""}
document.addEventListener("DOMContentLoaded",()=>{setupCommon();seedProducts()});