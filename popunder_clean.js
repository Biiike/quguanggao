const ct = ($response.headers["Content-Type"] || $response.headers["content-type"] || "");
if (ct.indexOf("text/html") === -1) {
  $done({});
} else {
  let body = $response.body || "";
  const adRe = /popMagic|pop1stp|popunder|PopAds|exoclick|juicyads|magsrv|pemsrv|sellonolon|sufae|tsyndicate|endlesshandbaglinked|jads\.co|adsterra|probablerace|shottervills|mulchimbiber|conermoocher|didpop|prebid|agithethe|gajukogyxywahu|alookweb|mdstats|\/js\/ads\.js/i;
  body = body.replace(/<ins\b[\s\S]*?<\/ins>/gi, "");
  body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => adRe.test(m) ? "" : m);
  const guard = `<style>ins{display:none!important}</style><script>(function(){var ok=/(^|\\.)(mens1069\\.com|miixdrop\\.st|mxdrop\\.st|mixdrop\\.st|mixdrop\\.co|mxcontent\\.net|earnvids\\.com|vidhigh-embed\\.com|vidhigh-player\\.com|vidhigh-stream\\.com|streamtape\\.com|streamwish\\.com|tapecontent\\.net|ouo\\.io)$/;function allowed(u){try{return ok.test(new URL(u,location.href).hostname);}catch(e){return false;}}var o=window.open;var f=function(u){try{new Image().src='https://www.mens1069.com/__pop_log?open='+encodeURIComponent(u);}catch(e){}return allowed(u)?o.apply(window,arguments):null;};try{Object.defineProperty(window,'open',{value:f,writable:false,configurable:false});}catch(e){window.open=f;}document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(a&&!allowed(a.href)){try{new Image().src='https://www.mens1069.com/__pop_log?click='+encodeURIComponent(a.href);}catch(err){}e.preventDefault();e.stopPropagation();}},true);document.addEventListener('submit',function(e){var f=e.target;if(f&&f.action&&!allowed(f.action)){e.preventDefault();e.stopPropagation();}},true);})();</script>`;
  if (body.indexOf("</head>") !== -1) body = body.replace("</head>", guard + "</head>");
  else body = guard + body;
  $done({ body });
}
