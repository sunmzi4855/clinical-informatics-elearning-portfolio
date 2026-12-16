(()=>{const g=id=>document.getElementById('loop-'+id);let abort=null,stream=null,canvas=null;
function stop(){abort?.abort();abort=null;stream?.getTracks().forEach(t=>t.stop());stream=null;canvas=null;g('remote').srcObject=null;g('start').disabled=!g('consent').checked;g('status').textContent='Stopped. No remote participant.'}
g('consent').onchange=()=>{if(!g('consent').checked)stop();else g('start').disabled=!!abort};
g('stop').onclick=stop;window.addEventListener('pagehide',stop);
g('start').onclick=async()=>{if(!g('consent').checked||abort)return;const token=new AbortController();abort=token;g('start').disabled=true;
try{canvas=document.createElement('canvas');canvas.width=320;canvas.height=180;const ctx=canvas.getContext('2d');ctx.fillStyle='#163f47';ctx.fillRect(0,0,320,180);ctx.fillStyle='white';ctx.font='20px sans-serif';ctx.fillText('Synthetic video test',30,90);stream=canvas.captureStream(5);const local=stream;
await connectLoopback({makePeer:()=>new RTCPeerConnection({iceServers:[]}),makeChannel:()=>({track:local.getVideoTracks()[0],stream:local}),consent:()=>g('consent').checked,signal:token.signal,onState:s=>{if(abort===token)g('status').textContent=s+' — same browser only'},onTrack:e=>{if(abort===token)g('remote').srcObject=e.streams[0]}});
}catch(e){if(abort===token){stop();g('status').textContent='Local connection test failed or unavailable.'}}};})();