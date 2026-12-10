# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Valid Room Boundary**: Only the 4 designated room IDs (`kerala`, `dear_1pm`, `dear_6pm`, `dear_8pm`) can be read or written. Arbitrary room IDs are rejected.
2. **Message Schema & Size Integrity**: Every message must contain `roomId`, `nickname` (2–24 chars), `text` (1–500 chars), `clientId` (8–64 alphanumeric/dash/underscore chars), `isAdmin` (boolean), and `createdAt` equal to `request.time`. No extra shadow fields are permitted. Messages are immutable once posted (`allow update: if false`).
3. **Anti-Spam URL Blocking**: Messages where `isAdmin == false` are strictly rejected if `text` contains `http://`, `https://`, `www.`, `.com`, or `t.me` (case-insensitive, multiline).
4. **Admin Privilege Separation**: Regular users cannot set `isAdmin: true`, cannot update `/rooms/{roomId}` announcements, cannot delete messages, and cannot change `/adminConfig/settings`. Admin mutations require either a verified admin email (`email_verified == true`) or an atomic `writeBatch` creating/updating `/adminAudit/{auditId}` with the matching secret PIN and `request.time`.
5. **No PIN Leakage**: `/adminConfig/{configId}` and `/adminAudit/{auditId}` deny all client `read` (`get` and `list`) operations so the admin PIN can never be queried or read by clients.

## 2. The "Dirty Dozen" Attack Payloads
1. **URL Spam Injection (`http://`)**: Regular user posts `{"text": "Check http://spam.in", "isAdmin": false, ...}` -> `PERMISSION_DENIED`.
2. **URL Spam Injection (`https://` / `www.`)**: Regular user posts `{"text": "Visit www.example.com", "isAdmin": false, ...}` -> `PERMISSION_DENIED`.
3. **Telegram Link Spam (`t.me`)**: Regular user posts `{"text": "Join t.me/lotterychannel", "isAdmin": false, ...}` -> `PERMISSION_DENIED`.
4. **Admin Spoofing on Message**: Regular user posts `{"text": "https://evil.com", "isAdmin": true, ...}` without atomic `adminAudit` PIN proof -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: User posts message with extra field `"verified": true` -> `PERMISSION_DENIED`.
6. **Timestamp Forgery**: User posts message with backdated client timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **Invalid Room ID**: User writes to `/rooms/hacked_room/messages/msg1` -> `PERMISSION_DENIED`.
8. **Oversized Payload (Denial of Wallet)**: User sends `text` of 2,000 characters or `nickname` of 100 characters -> `PERMISSION_DENIED`.
9. **Unauthorized Message Deletion**: Attacker calls `deleteDoc` on a message without an atomic `adminAudit` PIN proof -> `PERMISSION_DENIED`.
10. **Unauthorized Banner Tampering**: Attacker updates `/rooms/kerala` announcement without PIN proof -> `PERMISSION_DENIED`.
11. **PIN Enumeration Attempt**: Attacker calls `getDoc` on `/adminConfig/settings` or `getDocs` on `/adminAudit` -> `PERMISSION_DENIED`.
12. **Message Mutation Attempt**: Attacker calls `updateDoc` on an existing message to alter history -> `PERMISSION_DENIED`.
