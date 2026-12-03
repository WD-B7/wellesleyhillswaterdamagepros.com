(function(){var b=document.querySelector(".burger"),m=document.getElementById("mobmenu");if(!b||!m)return;
function set(o){m.hidden=!o;b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close menu":"Open menu");document.documentElement.style.overflow=o?"hidden":"";}
b.addEventListener("click",function(){set(m.hidden);});
m.addEventListener("click",function(e){if(e.target.closest("a"))set(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false);});
window.matchMedia("(min-width:901px)").addEventListener("change",function(q){if(q.matches)set(false);});})();