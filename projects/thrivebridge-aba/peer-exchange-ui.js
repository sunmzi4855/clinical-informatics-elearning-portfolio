(() => {
  'use strict';
  const $ = id => document.getElementById('peer-' + id), P = window.ThrivePeer;
  if (!$('join') || !P) return;
  let state = null;
  const status = text => { $('status').textContent = text; };
  function controls(active) {
    $('room').disabled = $('role').disabled = active;
    $('join').disabled = active || !$('consent').checked;
    $('leave').disabled = !active;
  }
  function message(s, type, extra = {}) {
    if (state !== s) return;
    s.channel.postMessage({v:P.VERSION,type,role:s.role,from:s.id,to:null,session:null,sent:Date.now(),...extra});
  }
  function end(text = 'Stopped. Synthetic video and signaling released.', tell = true) {
    const s = state;
    state = null;
    if (s) {
      clearInterval(s.announce); clearInterval(s.draw);
      clearTimeout(s.handshake); clearTimeout(s.callTimer);
      if (tell && s.peer && s.session) {
        try { s.channel.postMessage({v:P.VERSION,type:'leave',role:s.role,from:s.id,to:s.peer,session:s.session,sent:Date.now()}); } catch (_) {}
      }
      s.channel.onmessage = null; s.channel.close();
      if (s.pc) s.pc.close();
      if (s.stream) s.stream.getTracks().forEach(t => t.stop());
    }
    $('local').srcObject = null; $('remote').srcObject = null;
    $('consent').checked = false; controls(false); status(text);
  }
  function makeVideo(s) {
    const canvas = document.createElement('canvas'); canvas.width = 480; canvas.height = 270;
    const ctx = canvas.getContext('2d');
    let frame = 0;
    function draw() {
      ctx.fillStyle = s.role === 'caregiver' ? '#244e55' : '#305f4c'; ctx.fillRect(0,0,480,270);
      ctx.fillStyle = '#e8f5ee'; ctx.font = 'bold 24px system-ui';
      ctx.fillText(s.role === 'caregiver' ? 'Demo caregiver' : 'Demo clinician',24,40);
      ctx.font = '16px system-ui'; ctx.fillText('Synthetic video · no camera or microphone',24,70);
      ctx.fillStyle = '#9de9c9'; ctx.beginPath(); ctx.arc(30 + (frame++ % 40) * 10,155,20,0,2*Math.PI); ctx.fill();
      ctx.fillStyle = '#e8f5ee'; ctx.fillText('Frame ' + frame,24,245);
    }
    draw(); s.draw = setInterval(draw,150);
    s.stream = canvas.captureStream(8);
    $('local').srcObject = s.stream;
    return s.stream;
  }
  function peer(s) {
    if (s.pc) return s.pc;
    const pc = s.pc = new RTCPeerConnection({iceServers:[]});
    for (const track of makeVideo(s).getTracks()) pc.addTrack(track,s.stream);
    pc.ontrack = event => {
      if (state === s && event.track.kind === 'video') {
        $('remote').srcObject = event.streams[0] || new MediaStream([event.track]);
      }
    };
    pc.onconnectionstatechange = () => {
      if (state !== s) return;
      if (pc.connectionState === 'connected') {
        clearTimeout(s.handshake);
        status('Connected: two-tab synthetic video is flowing. No remote clinical call.');
      } else if (['failed','closed','disconnected'].includes(pc.connectionState)) {
        end('Connection ended. Rejoin with both participants to retry.');
      }
    };
    return pc;
  }
  async function sendDescription(s, type) {
    const pc = peer(s);
    const description = type === 'offer' ? await pc.createOffer() : await pc.createAnswer();
    await pc.setLocalDescription(description);
    await P.gather(pc);
    if (state !== s) return;
    const local = pc.localDescription;
    message(s,type,{to:s.peer,session:s.session,description:{type:local.type,sdp:local.sdp}});
  }
  async function onMessage(s, m) {
    if (state !== s || !P.matches(m,s)) return;
    if (m.type === 'leave') { end('Other participant left. Session and local media stopped.',false); return; }
    if (m.type === 'hello' && s.role === 'clinician') { message(s,'ready'); return; }
    if (m.type === 'ready' && s.role === 'caregiver') {
      s.peer = m.from; s.session = crypto.randomUUID(); clearInterval(s.announce);
      status('Both demo participants are ready. Exchanging offer…');
      await sendDescription(s,'offer'); return;
    }
    if (m.type === 'offer') {
      s.peer = m.from; s.session = m.session; clearInterval(s.announce);
      status('Validated offer received. Preparing answer…');
      await peer(s).setRemoteDescription(m.description);
      await sendDescription(s,'answer'); return;
    }
    if (m.type === 'answer' && s.pc && s.pc.signalingState === 'have-local-offer') {
      status('Validated answer received. Establishing local peer connection…');
      await s.pc.setRemoteDescription(m.description);
    }
  }
  $('consent').onchange = () => {
    if (!$('consent').checked && state) end('Consent withdrawn. Connection and media stopped.');
    else controls(Boolean(state));
  };
  $('join').onclick = () => {
    if (state || !$('consent').checked) return;
    const room = $('room').value.trim(), role = $('role').value;
    if (!P.validRoom(room)) { status('Use a fictional room beginning demo- followed by lowercase letters, numbers or hyphens.'); return; }
    if (!window.BroadcastChannel || !window.RTCPeerConnection || !window.crypto?.randomUUID || !HTMLCanvasElement.prototype.captureStream) {
      status('This browser cannot run the synthetic peer test. Use a current browser on HTTPS or localhost.'); return;
    }
    try {
      const s = state = {id:crypto.randomUUID(),role,peer:null,session:null,channel:new BroadcastChannel('thrivebridge-peer-v1:'+room)};
      controls(true); status('Waiting for the other consenting role in the same browser and room…');
      s.channel.onmessage = e => { onMessage(s,e.data).catch(() => { if (state === s) end('Exchange could not be completed. Rejoin to try again.'); }); };
      const announce = () => message(s, role === 'caregiver' ? 'hello' : 'ready');
      s.announce = setInterval(announce,1000); announce();
      s.handshake = setTimeout(() => { if (state === s) end('Offer/answer exchange expired. Rejoin to start a new test.'); },P.HANDSHAKE_MS);
      s.callTimer = setTimeout(() => { if (state === s) end('Two-hour demo session limit reached. Session ended.'); },P.CALL_MS);
    } catch (_) { end('Could not start local signaling.'); }
  };
  $('leave').onclick = () => end();
  window.addEventListener('pagehide',() => { if (state) end(); });
  controls(false);
})();
