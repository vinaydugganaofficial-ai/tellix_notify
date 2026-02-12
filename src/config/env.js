module.exports = {
  TELLIX_BASE: process.env.TELLIX_BASE,
  TELLIX_EMAIL: process.env.TELLIX_EMAIL,
  TELLIX_PASSWORD: process.env.TELLIX_PASSWORD,

  PORT: Number(process.env.PORT || 4000),

  // Prefer explicit full callback URL; fall back to CALLBACK_BASE + /webhook for legacy/dev.
  CALLBACK_URL: process.env.CALLBACK_URL || (process.env.CALLBACK_BASE ? `${process.env.CALLBACK_BASE}/webhook` : undefined),
  CALLBACK_BASE: process.env.CALLBACK_BASE,

  TOKEN_TTL: Number(process.env.TOKEN_TTL || 3600),
  LOG_LEVEL: process.env.LOG_LEVEL || "info",

  SENDER_NUMBER: process.env.SENDER_NUMBER,
  WABA_ID: process.env.WABA_ID,
  JOURNEY_ID: process.env.JOURNEY_ID,
  TEMPLATE_ID: process.env.TEMPLATE_ID,

  RECIPIENT_NUMBER: process.env.RECIPIENT_NUMBER,
  DEFAULT_DEPT_ID: process.env.DEFAULT_DEPT_ID || 100
};
