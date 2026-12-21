// All runtime switches. Read once per app build so tests can pass overrides.
const list = (v) => (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);

export function loadConfig(env = process.env) {
  return {
    port: Number(env.PORT) || 8080,
    intakePaused: env.INTAKE_PAUSED === 'true',
    enabledStates: list(env.ENABLED_STATES), // empty means all
    enabledOfficeTypes: list(env.ENABLED_OFFICE_TYPES), // empty means all
    corsOrigins: list(env.CORS_ORIGINS), // empty means no cross-origin access
    reviewTargetDays: Number(env.REVIEW_TARGET_DAYS) || 3,
    reviewersOnDuty: Number(env.REVIEWERS_ON_DUTY) || 0,
    reviewsPerReviewerPerDay: Number(env.REVIEWS_PER_REVIEWER_PER_DAY) || 20,
    backlogBusyDays: Number(env.BACKLOG_BUSY_DAYS) || 5,
    submitsPerHour: Number(env.SUBMITS_PER_HOUR) || 5,
    floodPerMinute: Number(env.FLOOD_PER_MINUTE) || 120,
    authSecret: env.AUTH_SECRET || '',
    databaseUrl: env.DATABASE_URL || '',
    seed: env.SEED === 'true',
    production: env.NODE_ENV === 'production',
    dataKey: env.DATA_KEY || '', // 32 bytes, base64. Encrypts raw text and TOTP secrets at rest.
    storageDir: env.STORAGE_DIR || './.private-files',
    avMode: env.AV_MODE || (env.CLAMD_HOST ? 'clamd' : 'off'),
    clamdHost: env.CLAMD_HOST || '127.0.0.1',
    clamdPort: Number(env.CLAMD_PORT) || 3310,
    powBits: env.POW_BITS === undefined ? 14 : Number(env.POW_BITS), // cookie free bot cost, 0 turns it off
    maxAssigned: Number(env.MAX_ASSIGNED_PER_REVIEWER) || 10,
    apiPerMinute: Number(env.API_KEY_PER_MINUTE) || 60,
  };
}
