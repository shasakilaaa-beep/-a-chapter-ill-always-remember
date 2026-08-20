const $=(q)=>document.querySelector(q);
const $$=(q)=>document.querySelectorAll(q);

window.addEventListener("load",()=>{
  setTimeout(()=>document.body.classList.add("loaded"),650);
});

const progress=$("#progressBar");
window.addEventListener("scroll",()=>{
  const d=document.documentElement;
  const max=d.scrollHeight-innerHeight;
  progress.style.width=(max>0?(scrollY/max)*100:0)+"%";
},{passive:true});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

const music=$("#music"), soundBtn=$("#soundBtn"), soundText=$("#soundText");
soundBtn.addEventListener("click",async()=>{
  try{
    if(music.paused){
      await music.play();
      soundBtn.classList.add("playing");
      soundText.textContent="jeda";
    }else{
      music.pause();
      soundBtn.classList.remove("playing");
      soundText.textContent="musik";
    }
  }catch(err){
    showToast("Tambahkan file “Mengejar Mimpi.mp3” ke folder utama GitHub dulu 🎵");
  }
});

function showToast(text){
  const t=$("#toast"); t.textContent=text; t.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>t.classList.remove("show"),3200);
}

$$(".photo-card img").forEach(img=>{
  img.addEventListener("click",()=>{
    $("#lightboxImg").src=img.src;
    $("#lightboxCaption").textContent=img.closest("figure").querySelector("b").textContent;
    $("#lightbox").classList.add("open");
  });
});
$("#closeLightbox").addEventListener("click",()=>$("#lightbox").classList.remove("open"));
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")e.currentTarget.classList.remove("open")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#lightbox").classList.remove("open")});

document.addEventListener("click",e=>{
  if(e.target.closest("a,button,.photo-frame"))return;
  const s=document.createElement("span");
  s.textContent=["♡","✦","·","☁"][Math.floor(Math.random()*4)];
  s.className="click-spark";
  s.style.left=e.clientX+"px"; s.style.top=e.clientY+"px";
  document.body.appendChild(s);
  setTimeout(()=>s.remove(),1200);
});

const sparkStyle=document.createElement("style");
sparkStyle.textContent=`
.click-spark{position:fixed;z-index:1000;pointer-events:none;color:#b9cbff;font-size:18px;animation:sparkRise 1.2s ease forwards}
@keyframes sparkRise{to{transform:translateY(-75px) rotate(30deg) scale(1.4);opacity:0}}
`;
document.head.appendChild(sparkStyle);

// Subtle mouse parallax for desktop
if(matchMedia("(pointer:fine)").matches){
  const sky=$(".sky");
  window.addEventListener("mousemove",e=>{
    const x=(e.clientX/innerWidth-.5), y=(e.clientY/innerHeight-.5);
    sky.style.transform=`translate(${x*-7}px,${y*-5}px) scale(1.015)`;
  });
}

// If audio file is absent, do not break the page.
music.addEventListener("error",()=>showToast("Musik belum ditemukan — upload “Mengejar Mimpi.mp3” ke root repository."));
