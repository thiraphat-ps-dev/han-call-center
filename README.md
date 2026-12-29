# ห่านคอลเซ็นเตอร์ (Goose Call Centre)

Practice for spotting scams, in Thai. A goose keeps phoning a hen for her savings. Mark the lines that smell wrong, then hang up in time. Some callers are real, and hanging up on granny has consequences.

**Play:** https://thiraphat-ps-dev.github.io/han-call-center/

- 8 kinds of scam, 24 calls: parcels, fake police, OTP, fake shops, paid-to-like jobs, guaranteed profit, new-number friends, recovery scams
- Every suspicious line says why it is suspicious, and every call ends with the safe thing to do
- Quick round: real or fake, against the clock
- Works with keys (1 to 6, V, T, Enter) and on a phone

Banks and companies in the calls are invented. The real contacts on the front page (1441, thaipoliceonline.go.th, SEC Check First) were checked in December 2026.

No build step: open `index.html`. The calls are in `calls.js`, the game in `game.js`. `kit.js` and `kit.css` are the frame shared with its sister sites.
