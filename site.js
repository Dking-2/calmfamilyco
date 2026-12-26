/* Calm Family Company: dismissible free Starter Kit bar + anonymous click counts (GoatCounter, no cookies). */
(function(){
  function count(name){ if(window.goatcounter&&window.goatcounter.count) window.goatcounter.count({path:name,title:name,event:true}); }
  window.cfCount=count;
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a)return;
    var m, h=a.href, where=a.closest(".kit-bar")?"-bar":"";
    if((m=h.match(/payhip\.com\/b\/(\w+)/))) count("click-payhip-"+m[1]+where);
    else if(/payhip\.com/.test(h)) count("click-payhip-store");
    else if(/gumroad\.com/.test(h)) count("click-gumroad");
    else if(/fourthwall\.com/.test(h)) count("click-merch");
    else if(/talkingparents\.com/.test(h)) count("click-talkingparents");
    else if(/amazon\.com/.test(h)) count("click-amazon");
    else if((m=h.match(/(instagram|pinterest|tumblr)\.com|(bsky)\.app/))) count("click-follow-"+(m[1]||m[2]));
  });
  var KEY="cf-kit-bar-hidden";
  try{ if(+localStorage.getItem(KEY)>Date.now()) return; }catch(e){}
  var bar=document.createElement("aside");
  bar.className="kit-bar"; bar.setAttribute("aria-label","Free Starter Kit"); bar.hidden=true;
  bar.innerHTML='<p><strong>Free Co-Parenting Starter Kit</strong><span>4 fillable printables, $0</span></p><a href="https://payhip.com/b/mE1qu">Get it free</a><button type="button" aria-label="Hide this bar">&times;</button>';
  document.body.appendChild(bar);
  var ctas=document.querySelectorAll(".kit-feature,.kit-cta");
  function update(){
    // Stay out of the way near the top, and whenever the full Starter Kit box is already on screen.
    var show=window.scrollY>500;
    ctas.forEach(function(c){var r=c.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)show=false;});
    bar.hidden=!show; document.body.classList.toggle("has-kit-bar",show);
  }
  bar.querySelector("button").addEventListener("click",function(){
    bar.remove(); document.body.classList.remove("has-kit-bar"); removeEventListener("scroll",update);
    try{localStorage.setItem(KEY,Date.now()+14*864e5);}catch(e){}
  });
  addEventListener("scroll",update,{passive:true}); update();
})();
