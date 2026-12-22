# Synthetic 270/271 rehearsal
Select a fixed fictional member and date, then generate a paired request and response. The existing eligibility classifier interprets the response. This is a simplified segment example, not a standards-compliant X12 interchange; no transmission, payer credentials, background scheduler, or authorization change. No real identifiers are accepted. Existing monthly due-check dashboard is unchanged.
Run: node --test x12-rehearsal.test.cjs
Manual check: select each member, generate, verify active/inactive/rejected status and matching trace IDs. Keyboard and screen-reader behavior require browser testing.
