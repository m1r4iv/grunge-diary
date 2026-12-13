const KEY="deadPixelDiary_v1";
const $=id=>document.getElementById(id);
function getPosts(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}}
function savePosts(posts){try{localStorage.setItem(KEY,JSON.stringify(posts));return true}catch{alert("Browser storage is full. Try a smaller image.");return false}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeLink(s){try{let u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return""}}
function updateClock(){let d=new Date();$("clock").textContent=d.toLocaleTimeString("en-GB");$("date").textContent=d.toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).toUpperCase()}
setInterval(updateClock,1000);updateClock();
function type(p){return p.image?"image":p.song?"music":"text"}
function render(){
 let all=getPosts(),q=$("search").value.toLowerCase(),f=$("filter").value;
 let shown=all.filter(p=>(p.title+" "+p.body).toLowerCase().includes(q)&&(f==="all"||type(p)===f));
 $("postCount").textContent=String(all.length).padStart(2,"0")+" ENTRIES";
 $("entries").innerHTML=shown.map(p=>`<article class="entry">
 <div class="entry-meta"><span>${esc(p.date)}</span><span>${type(p).toUpperCase()} // ${esc(p.time)}</span></div>
 <button class="delete" data-id="${p.id}">[ DELETE × ]</button>
 ${p.title?`<h3>✦ ${esc(p.title)}</h3>`:""}
 ${p.body?`<div class="entry-text">${esc(p.body)}</div>`:""}
 ${p.image?`<img src="${p.image}" alt="diary image">`:""}
 ${p.song?`<a class="song" href="${esc(p.song)}" target="_blank" rel="noopener">♫ OPEN THIS TRACK ↗</a>`:""}
 </article>`).join("");
 $("empty").style.display=shown.length?"none":"block";
 $("empty").innerHTML=all.length&&!shown.length?"✧ NO MATCHES IN THE VOID ✧<br><small>try another search.</small>":"✧ NOTHING HERE YET ✧<br><small>leave the first trace.</small>";
}
$("postForm").addEventListener("submit",e=>{
 e.preventDefault();
 let title=$("title").value.trim(),body=$("body").value.trim(),song=safeLink($("song").value.trim()),file=$("photo").files[0];
 if(!title&&!body&&!song&&!file){alert("Write something or attach a picture/song first.");return}
 const publish=image=>{
  let d=new Date(),p={id:Date.now().toString(),title,body,song,image,date:d.toLocaleDateString("en-US"),time:d.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})};
  let posts=getPosts();posts.unshift(p);if(savePosts(posts)){$("postForm").reset();render();$("diary").scrollIntoView({behavior:"smooth"})}
 };
 if(file){
  if(!file.type.startsWith("image/")){alert("Choose an image file.");return}
  if(file.size>1.2*1024*1024){alert("Please use an image under 1.2 MB so it can fit in browser storage.");return}
  let r=new FileReader();r.onload=()=>publish(r.result);r.readAsDataURL(file);
 }else publish("");
});
$("entries").addEventListener("click",e=>{let b=e.target.closest("[data-id]");if(!b)return;if(confirm("Delete this diary entry?")){savePosts(getPosts().filter(p=>p.id!==b.dataset.id));render()}});
$("search").addEventListener("input",render);$("filter").addEventListener("change",render);render();
