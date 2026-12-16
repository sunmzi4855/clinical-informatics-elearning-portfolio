(function(root){
async function connectLoopback({makePeer,makeChannel,consent,onState=()=>{},onTrack=()=>{},signal}){
 if(!consent())throw Error('Consent required');
 const a=makePeer(),b=makePeer();let closed=false;
 const close=()=>{if(closed)return;closed=true;a.close();b.close();onState('Stopped')};
 const check=()=>{if(closed||!consent()||signal?.aborted)throw Error('Stopped')};
 signal?.addEventListener('abort',close,{once:true});
 try{
 check();b.ontrack=e=>{if(!closed&&consent())onTrack(e)};
 const channel=makeChannel();a.addTrack(channel.track,channel.stream);
 // Non-trickle signaling: exchange complete SDP after ICE gathering.
 async function gather(peer){if(peer.iceGatheringState==='complete')return;
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>finish(Error('ICE gathering timeout')),10000);
 function finish(error){clearTimeout(timer);peer.removeEventListener('icegatheringstatechange',change);signal?.removeEventListener('abort',abort);error?reject(error):resolve()}
 function change(){if(peer.iceGatheringState==='complete')finish()}
 function abort(){finish(Error('Stopped'))}
 peer.addEventListener('icegatheringstatechange',change);signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();else change()})}
 await a.setLocalDescription(await a.createOffer());await gather(a);check();
 await b.setRemoteDescription(a.localDescription);check();
 await b.setLocalDescription(await b.createAnswer());await gather(b);check();
 await a.setRemoteDescription(b.localDescription);check();
 a.onconnectionstatechange=()=>{if(!closed)onState('Local peer: '+a.connectionState)};
 onState('Local peer: '+a.connectionState);return {close};
 }catch(e){close();throw e}
}
if(typeof module!=='undefined')module.exports={connectLoopback};else root.connectLoopback=connectLoopback;
})(globalThis);
