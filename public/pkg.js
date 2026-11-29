(function(){
var K="AIzaSyA_miSNVZnqnaDi_8GwBNRZzEp-AlDncz8",P="drayaclinic";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
fetch("https://firestore.googleapis.com/v1/projects/"+P+"/databases/(default)/documents/nexora_site/packages?key="+K).then(function(r){return r.ok?r.json():null}).then(function(d){
 if(!d||!d.fields||!d.fields.data)return;var j;try{j=JSON.parse(d.fields.data.stringValue)}catch(e){return}
 var g=document.querySelector("#packages .grid");if(!g||!j.packages||!j.packages.length)return;
 var t=document.querySelector("#packages .eyebrow");
 g.innerHTML=j.packages.map(function(p){var li=(p.features||[]).map(function(f){return"<li>"+esc(f)+"</li>"}).join("");
  var a=p.url?'<a class="lnk" href="'+esc(p.url)+'" target="_blank" rel="noopener">See a live example'+(p.demo?": "+esc(p.demo):"")+'</a>':"";
  return'<div class="card"><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><p style="margin-top:12px;font-size:18px;color:#fff"><b>'+esc(p.price)+'</b></p><ul>'+li+'</ul>'+a+'</div>'}).join("");
 if(j.title){var h=document.querySelector("#packages h2");if(h)h.textContent=j.title}
 if(j.lead){var l=document.querySelector("#packages .lead");if(l)l.textContent=j.lead}
}).catch(function(){});
})();
