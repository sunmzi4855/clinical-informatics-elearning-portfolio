# Local signaling rehearsal

Open the application in two tabs of the same browser and origin. Select different simulated roles, use the same fictional demo-room, consent independently, and join. Send readiness from one tab and observe the other. Leave or withdraw consent and observe the departure. Try different room names to verify isolation; try joining without consent to verify rejection. Reload to verify no persistent session. These are manual test cases, not executed browser tests.

BroadcastChannel is local to the browser storage partition; it is not a remote signaling server, authentication, SDP/ICE exchange, or media transport. Messages are not trusted or confidential. No patient data. Future remote signaling requires authenticated session membership, expiry, replay protection, TLS and TURN planning. No recording or paid service.
