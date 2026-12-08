// Everything here is taken from Authologic's public developer docs:
// developer.authologic.com/docs/technical/conversation-statuses
// developer.authologic.com/docs/technical/errors
// developer.authologic.com/docs/integration/callbacks
// developer.authologic.com/docs/integration/going-live

const DOCS = "https://developer.authologic.com/docs";
export const LINKS = {
  statuses: `${DOCS}/technical/conversation-statuses`,
  errors: `${DOCS}/technical/errors`,
  callbacks: `${DOCS}/integration/callbacks`,
  goingLive: `${DOCS}/integration/going-live`,
  testing: `${DOCS}/integration/testing`,
};

export const LIFECYCLE = {
  CREATED: "The conversation exists, but the user hasn't been sent to it yet.",
  IN_PROGRESS: "The user started verifying and hasn't finished.",
  FINISHED: "The process is over. This does not mean the user passed: the product status below decides that.",
  CANCELED: "The user stopped the process on Authologic's pages.",
  EXPIRED: "The user never finished and the conversation timed out under the client's retention setting.",
};

export const PRODUCT = {
  IN_PROGRESS: { label: "still collecting", tone: "wait" },
  FINISHED: { label: "passed: every required field came back", tone: "ok" },
  PARTIAL: { label: "partly passed: only some required fields came back", tone: "warn" },
  FAILED: { label: "failed: none of the required fields came back", tone: "bad" },
};

// What a client should do next, by failure code.
// retry    = same method again is worth it (photo, connection, provider hiccup)
// switch   = offer a different method (this one can't work for this user)
// stop     = don't retry, decide by policy
// user     = the user chose not to continue; a nudge, not a fix
// review   = a person has to look
// fix      = the client's own data or integration is wrong
// internal = never shown to the end user (docs say so explicitly)
export const ACTIONS = {
  retry: { label: "Ask the user to try again", user: true },
  switch: { label: "Offer another verification method", user: true },
  stop: { label: "Don't retry; decide by your policy", user: true },
  user: { label: "Send a gentle reminder", user: true },
  review: { label: "Send to manual review", user: true },
  fix: { label: "Fix the data you send us", user: false },
  internal: { label: "Internal only: handle in your risk process", user: false },
};

export const CODES = {
  SCAN_GENERIC_ERROR: ["retry", "Something went wrong reading the document."],
  SCAN_DOCUMENT_NOT_DETECTED: ["retry", "No document could be found in the photo."],
  SCAN_DOCUMENT_TYPE_MISMATCH: ["switch", "The user picked one document type but scanned another."],
  SCAN_DOCUMENT_EXPIRED: ["stop", "The document has expired."],
  SCAN_DOCUMENT_SIDE_MISMATCH: ["retry", "The wrong side of the document was shown."],
  SCAN_DOCUMENT_NOT_SUPPORTED: ["switch", "This document type isn't supported by the provider."],
  SCAN_DOCUMENT_TOO_BLURRY: ["retry", "The document photo was too blurry."],
  SCAN_DOCUMENT_COUNTRY_MISMATCH: ["switch", "The country chosen doesn't match the document."],
  SCAN_DOCUMENT_DAMAGED: ["stop", "The document looks damaged."],
  SCAN_DOCUMENT_NOT_FULLY_VISIBLE: ["retry", "Part of the document was outside the photo."],
  SCAN_DOCUMENT_READ_FAILED_ID: ["retry", "The document number couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_NATIONAL_ID: ["retry", "The national ID number couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_FIRSTNAME: ["retry", "The first name couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_LASTNAME: ["retry", "The last name couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_FULLNAME: ["retry", "The full name couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_ADDRESS: ["retry", "The address couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_ISSUE_DATE: ["retry", "The issue date couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_EXPIRY_DATE: ["retry", "The expiry date couldn't be read."],
  SCAN_DOCUMENT_READ_FAILED_BIRTHDATE: ["retry", "The date of birth couldn't be read."],
  SCAN_DOCUMENT_DATA_INCONSISTENCY: ["review", "The data on the document doesn't add up, for example the dates."],
  SCAN_DOCUMENT_MRZ_NOT_DETECTED: ["retry", "The machine-readable lines couldn't be found."],
  SCAN_DOCUMENT_MRZ_READ_FAILED: ["retry", "The machine-readable lines couldn't be read."],
  SCAN_DOCUMENT_PROBABLY_FAKE: ["review", "The document may not be genuine."],
  SCAN_DOCUMENT_LOW_QUALITY: ["retry", "The scan quality was too low."],
  SCAN_DOCUMENT_WRONG_ADDRESS: ["review", "The address doesn't match the one on record."],
  SCAN_DOCUMENT_UNIQUE_DOCUMENT: ["review", "The document's uniqueness couldn't be confirmed."],
  SCAN_DOCUMENT_DATA_MISMATCH: ["review", "The user's data doesn't match the document."],
  SCAN_FACE_TOO_MANY_PEOPLE: ["retry", "More than one person was in the selfie."],
  SCAN_FACE_TOO_BLURRY: ["retry", "The selfie was too blurry."],
  SCAN_FACE_NOT_DETECTED: ["retry", "No face was found in the selfie."],
  SCAN_FACE_UNCERTAIN: ["review", "The face couldn't be confirmed as a match."],
  SCAN_FACE_MISMATCH: ["review", "The selfie doesn't match the document photo."],
  SCAN_FACE_PROBABLY_FAKE: ["review", "The selfie may not be a live person."],
  ABANDONED: ["user", "The user left before finishing."],
  ABANDONED_AFTER_PROCESSED: ["user", "The user left after their data was already processed."],
  FRAUD_SUSPICION: ["internal", "Fraud is suspected."],
  INSUFFICIENT_AGE: ["stop", "The user is too young for this check."],
  INSUFFICIENT_PRIVILEGES: ["switch", "The user's account with the provider has limited access."],
  ELECTRONIC_DOCUMENT_ACCESS_ERROR: ["retry", "The chip couldn't be read, or the PIN was wrong."],
  BANK_NO_ACCOUNTS_SHARED: ["user", "The user didn't share any bank account."],
  NO_DATA_SHARED: ["user", "The user didn't agree to share their data, or cancelled at the provider."],
  NO_IDENTITY_FOUND: ["switch", "The provider has no matching identity for this user."],
  NO_USER_FOUND: ["switch", "The provider couldn't find this user's account."],
  PROVIDER_SERVER_ERROR: ["retry", "The provider had a technical error."],
  PROVIDER_UNAVAILABLE: ["retry", "The provider couldn't be reached."],
  SOURCE_UNAVAILABLE: ["retry", "The provider couldn't reach its source, for example the bank."],
  PROVIDER_BLACKLIST: ["internal", "The provider has this user blocked."],
  USER_NOT_AUTHORIZED: ["retry", "Wrong password, PIN or code at the provider."],
  ENQUIRY_FORM_NOT_FILLED: ["user", "The user didn't fill in the whole form."],
  E_IDENTITY_ACCESS_ERROR: ["retry", "The user's digital ID wallet couldn't be accessed."],
  TOO_MANY_ATTEMPTS: ["stop", "Too many attempts; the provider refused."],
  MANUAL_OPERATION_REQUIRED: ["review", "This verification needs a manual check."],
  DATA_VALIDATION_ERROR: ["fix", "Data sent for checking had the wrong format, for example an ID number."],
};

// The docs: FRAUD_SUSPICION and PROVIDER_BLACKLIST "must not be exposed to end users".
export const INTERNAL_ONLY = Object.keys(CODES).filter((c) => CODES[c][0] === "internal");

export const END_USER = {
  retry: "We couldn't finish checking your ID this time. Please try again in good light, with the whole document in the frame.",
  switch: "This way of verifying didn't work for your ID. Please choose another option on the next screen.",
  stop: "We weren't able to verify your identity with this document. Please contact our support team.",
  user: "Your verification isn't finished yet. You can pick up where you left off using the same link.",
  review: "Thanks, we've got your details. Our team is reviewing them and will get back to you shortly.",
  fix: "We couldn't start your verification. Please contact our support team.",
  internal: "Thanks, we've got your details. Our team is reviewing them and will get back to you shortly.",
};

export const GO_LIVE = [
  { id: "sandbox", text: "Integration tested on sandbox.authologic.com, using the public:sandbox strategy to force each result", link: LINKS.testing },
  { id: "statuses", text: "Code checks the product status (FINISHED / PARTIAL / FAILED), not only the conversation status", link: LINKS.statuses },
  { id: "callback2xx", text: "Callback endpoint answers 200, 201, 202 or 204, otherwise Authologic retries for days", link: LINKS.callbacks },
  { id: "dedupe", text: "Callbacks are de-duplicated by event id (the same event can arrive more than once)", link: LINKS.callbacks },
  { id: "signature", text: "X-Signature and X-Signature-Timestamp are verified on every callback", link: LINKS.callbacks },
  { id: "loose", text: "Callback parsing ignores fields it doesn't know yet", link: LINKS.callbacks },
  { id: "internal", text: "FRAUD_SUSPICION and PROVIDER_BLACKLIST never shown in user-facing messages", link: LINKS.errors },
  { id: "config", text: "Authologic has copied the sandbox config to production", link: LINKS.goingLive },
  { id: "address", text: "Production API address swapped in for sandbox.authologic.com", link: LINKS.goingLive },
  { id: "key", text: "Production API key in place", link: LINKS.goingLive },
  { id: "sigkey", text: "Production callback signature key in place", link: LINKS.goingLive },
];
