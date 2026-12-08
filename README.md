# Authologic conversation reader

A job sample by Dhruv Paleja for Authologic's **Customer Success Specialist (FinTech / Identity Verification)** role. Not affiliated with Authologic.

Live: https://dhruvpaleja.github.io/authologic-conversation-reader/

Paste a conversation (`GET /api/conversations/{id}`) or a callback body. The reader:

- shows the conversation status and every product status side by side (FINISHED + FAILED is not a pass),
- explains each failure code and maps it to an action: try again, switch method, stop, nudge, manual review, fix your data, internal only,
- keeps `FRAUD_SUSPICION` and `PROVIDER_BLACKLIST` out of any end-user message, as the docs require,
- adds callback notes (answer with 2xx, de-duplicate by event id),
- writes a reply to the client's team and a neutral message for their user.

A go-live tracker turns the Going Live page plus the callback and status rules into one checklist per client.

- `reader/codes.js`: statuses, all 53 documented failure codes, end-user lines, go-live items, each sourced from developer.authologic.com
- `reader/read.js`: parsing (also pulls JSON out of a log line), the next step, the client reply
- `reader/samples.js`: six made-up tickets
- `test/read.test.js`: 11 tests with `node --test`

```
npm test
npm run dev
```
