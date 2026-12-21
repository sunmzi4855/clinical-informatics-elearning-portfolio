/* ThriveBridge consent-based, local-only WebRTC signaling test.
   No real patient data, camera, microphone, network signaling service or authentication. */
(function (root) {
  'use strict';
  const VERSION = 1, HANDSHAKE_MS = 5 * 60 * 1000, CALL_MS = 2 * 60 * 60 * 1000;
  const roles = ['caregiver', 'clinician'];
  const validRoom = room => /^demo-[a-z0-9-]{1,35}$/.test(room);
  const validId = id => typeof id === 'string' && /^[a-zA-Z0-9-]{8,80}$/.test(id);
  function validate(m, now = Date.now()) {
    if (!m || m.v !== VERSION || !roles.includes(m.role) || !validId(m.from) ||
        !Number.isSafeInteger(m.sent) || m.sent > now + 5000 || now - m.sent > HANDSHAKE_MS) return false;
    if (m.type === 'hello' || m.type === 'ready')
      return m.type === (m.role === 'caregiver' ? 'hello' : 'ready') && m.to === null && m.session === null;
    if (!validId(m.to) || !validId(m.session) || m.to === m.from) return false;
    if (m.type === 'leave') return true;
    if (m.type !== 'offer' && m.type !== 'answer') return false;
    if (m.role !== (m.type === 'offer' ? 'caregiver' : 'clinician')) return false;
    return m.description && m.description.type === m.type &&
      typeof m.description.sdp === 'string' && m.description.sdp.length < 150000 &&
      m.description.sdp.startsWith('v=0') && /(?:^|\r?\n)m=video\s/.test(m.description.sdp) &&
      !/(?:^|\r?\n)m=audio\s/.test(m.description.sdp);
  }
  function matches(m, state, now = Date.now()) {
    if (!validate(m, now) || m.from === state.id || m.role === state.role) return false;
    if (m.type === 'hello' || m.type === 'ready') return !state.peer;
    if (m.to !== state.id) return false;
    if (m.type === 'offer') return state.role === 'clinician' && !state.peer;
    return m.from === state.peer && m.session === state.session;
  }
  async function gather(pc, timeout = 10000) {
    if (pc.iceGatheringState === 'complete') return;
    await new Promise((resolve, reject) => {
      const finish = () => { clearTimeout(timer); pc.removeEventListener('icegatheringstatechange', change); };
      const change = () => { if (pc.iceGatheringState === 'complete') { finish(); resolve(); } };
      const timer = setTimeout(() => { finish(); reject(Error('ICE gathering timed out')); }, timeout);
      pc.addEventListener('icegatheringstatechange', change); change();
    });
  }
  const exported = { VERSION, HANDSHAKE_MS, CALL_MS, validRoom, validate, matches, gather };
  if (typeof module !== 'undefined' && module.exports) module.exports = exported;
  else root.ThrivePeer = exported;
})(typeof globalThis !== 'undefined' ? globalThis : this);
