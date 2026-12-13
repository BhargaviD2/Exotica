// ═══════════════════════════════════════
// SHARED HELPERS — used by the shop page and the admin page
// ═══════════════════════════════════════
const EX_CFG=window.EXOTICA_CONFIG||{};

// Escape text before putting it into HTML
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// Normalise text for searching (lower case, punctuation removed, Marathi kept)
function norm(s){return String(s==null?'':s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();}

// Device storage that never crashes if storage is blocked or full
const store={
  get(k,fb){try{const v=localStorage.getItem(k);return v==null?fb:JSON.parse(v);}catch(e){return fb;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}},
  del(k){try{localStorage.removeItem(k);}catch(e){}},
};

// Call the Google Apps Script web app.
// Sent as text/plain so the browser needs no extra permission round-trip (CORS pre-flight),
// which Apps Script does not support. Throws an Error whose .code is the server's error code.
async function api(action,data,opts){
  const timeoutMs=(opts&&opts.timeoutMs)||15000;
  if(!EX_CFG.apiUrl){const e=new Error('NO_API');e.code='NO_API';throw e;}
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),timeoutMs);
  try{
    let res;
    try{
      res=await fetch(EX_CFG.apiUrl,{
        method:'POST',redirect:'follow',signal:ctrl.signal,
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify(Object.assign({action},data||{})),
      });
    }catch(netErr){const e=new Error('NETWORK');e.code='NETWORK';throw e;}
    let j=null;
    try{j=await res.json();}catch(x){}
    if(!j||!j.ok){const code=(j&&j.error)||'SERVER';const e=new Error(code);e.code=code;e.detail=j&&j.message;throw e;}
    return j;
  }finally{clearTimeout(timer);}
}

// ─── Sabji of the Day (shared wording for shop + admin) ───
// s = {code, price, per, note}
function sabjiPriceText(s){
  if(!s||!(Number(s.price)>0))return '';
  const p=Number(s.price),txt='₹'+(Number.isInteger(p)?p:p.toFixed(2));
  return s.per?txt+' / '+s.per:txt;
}
// Sensible "per" for a product's selling unit: pav → 250g, kg → kg, otherwise the unit itself
function defaultPer(p){return !p?'':p.unit==='pav'?'250g':p.unit;}
