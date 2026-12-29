/* Shows the student's web page in a closed box. The small script in PRE shows alerts and errors and answers the check. */
const PRE =
  '<!DOCTYPE html><meta charset="utf-8"><style>body{font:16px system-ui;margin:14px;color:#111}</style><script>const __s=t=>{const d=document.createElement("p");d.style.cssText="background:#ffd9de;padding:8px;border-radius:6px";d.textContent=t;(document.body||document.documentElement).append(d)};window.alert=x=>__s("A script ran: "+x);window.onerror=x=>{__s("Error: "+x)};addEventListener("message",async v=>{if(v.source!==parent||!v.data||!v.data.t)return;let ok=false;try{ok=!!await (0,eval)(v.data.t)}catch(x){}parent.postMessage({k:v.data.k,ok},"*")});addEventListener("load",()=>setTimeout(()=>parent.postMessage({drawn:1},"*"),60))<\/script>';
addEventListener('message', (e) => {
  if (e.source !== parent || typeof e.data?.html != 'string') return;
  document.open();
  document.write(PRE + e.data.html);
  document.close();
});
parent.postMessage({ ready: 1 }, '*');
