# Threat model (draft, needs review by a security person)

Assets: reporter anonymity, raw report text before decision, desk accounts, the audit log.

| Threat | Mitigation today | Gap |
| --- | --- | --- |
| Server stores IP or user agent | No request logger. Rate limit keys are salted hashes in memory, rotated hourly. Tests check the store and console. | Hosting platform logs and proxies are outside our code (open decision 2). |
| Reporter identified from time | Day precision only | Day precision plus small volumes can still narrow a reporter |
| Reporter identified from text or photo | Identifier suggestions, client side photo metadata strip | No server side EXIF strip, no document scan yet |
| Third party tracking | No third party requests, tests scan for it | None known |
| Desk account takeover | Invite only, magic link plus TOTP, server roles | Email provider not chosen. Session is a bearer token with 8 hour life |
| Insider changes the log | Hash chained log, database trigger blocks update and delete | Chain head is not yet anchored outside the database |
| Compelled disclosure | Raw text deleted on decision, nothing else identifying kept | Backups keep raw text until they expire (open decision 2) |
| Flooding and abuse | Per hour and per minute limits, pause switch, staged rollout | No bot challenge yet, a cookie free one must be chosen |

Not built yet: encrypted columns, backups drill, antivirus, signed URL storage.
