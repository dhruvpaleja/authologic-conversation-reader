// Made-up tickets shaped like the examples in Authologic's docs. No real users.
export const SAMPLES = [
  {
    id: "finished-failed",
    client: "Lena (fintech app)",
    subject: "status says FINISHED but user isn't verified?",
    text: `{
  "id": "2161d11b-24ff-1430-8635-e3d4dc138fff",
  "userKey": "ff97b4cc-81f4-413a-8bab-d0bd89da9a1f",
  "status": "FINISHED",
  "result": {
    "identity": {
      "status": "FAILED",
      "errors": ["SCAN_DOCUMENT_TOO_BLURRY"],
      "user": {}
    }
  }
}`,
  },
  {
    id: "fraud",
    client: "Tomasz (lending)",
    subject: "what do we tell this customer?",
    text: `{
  "id": "02eb1705-fe8f-4d3d-b768-f48b06d26a7e",
  "created": "2026-12-08T09:14:02.120Z",
  "target": "CONVERSATION",
  "event": "FINISHED",
  "payload": {
    "conversation": {
      "id": "e0c0b3cc-8238-414f-9940-9f14bd1b8693",
      "status": "FINISHED",
      "result": {
        "identity": { "status": "FAILED", "errors": ["SCAN_FACE_MISMATCH", "FRAUD_SUSPICION"], "user": {} }
      }
    }
  }
}`,
  },
  {
    id: "partial-bank",
    client: "Ines (marketplace)",
    subject: "identity ok, bank part failed",
    text: `{
  "id": "c12c1adc-3ff0-4d32-b95c-c593135c903e",
  "status": "FINISHED",
  "result": {
    "identity": { "status": "PARTIAL", "user": { "person": { "name": { "firstName": "Jan", "lastName": "Testowy" } } } },
    "bankTransactions": { "status": "FAILED", "errors": ["BANK_NO_ACCOUNTS_SHARED"] }
  }
}`,
  },
  {
    id: "expired",
    client: "Mark (betting)",
    subject: "callback says EXPIRED, did we break something",
    text: `POST /hooks/authologic  200
{"id":"7a1c...","created":"2026-12-07T22:01:11Z","target":"CONVERSATION","event":"EXPIRED","payload":{"conversation":{"id":"9b8e2f10-1c2d-4e5f-8a9b-0c1d2e3f4a5b","status":"EXPIRED","result":{"identity":{"status":"IN_PROGRESS"}}}}}`,
  },
  {
    id: "validation",
    client: "Ola (insurance)",
    subject: "database check fails every time",
    text: `{
  "id": "5d6e7f80-91a2-4b3c-8d4e-5f6a7b8c9d0e",
  "status": "FINISHED",
  "result": {
    "databaseVerification": { "status": "FAILED", "errors": ["DATA_VALIDATION_ERROR"] }
  }
}`,
  },
  {
    id: "ok",
    client: "Sven (neobank)",
    subject: "just checking this one is fine",
    text: `{
  "id": "c12c1adc-3ff0-4d32-b95c-c593135c903e",
  "status": "FINISHED",
  "result": {
    "identity": { "status": "FINISHED", "user": { "person": { "name": { "firstName": "Jan", "lastName": "Testowy" } } } }
  }
}`,
  },
];
