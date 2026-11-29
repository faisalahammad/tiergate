import {
  DEFAULT_REQUEST_QUOTA_RESET_AT,
  REQUEST_QUOTA_RESET_AT_ENV,
  requestQuotaResetAtMs,
} from './request-quota-window';

describe('request quota window', () => {
  const original = process.env[REQUEST_QUOTA_RESET_AT_ENV];

  afterEach(() => {
    if (original === undefined) delete process.env[REQUEST_QUOTA_RESET_AT_ENV];
    else process.env[REQUEST_QUOTA_RESET_AT_ENV] = original;
  });

  it('accepts a deployment-specific reset override', () => {
    process.env[REQUEST_QUOTA_RESET_AT_ENV] = '2026-07-10T12:34:56Z';

    expect(requestQuotaResetAtMs()).toBe(Date.parse('2026-07-10T12:34:56Z'));
  });

  it('falls back when the reset override is invalid', () => {
    process.env[REQUEST_QUOTA_RESET_AT_ENV] = 'not-a-date';

    expect(requestQuotaResetAtMs()).toBe(Date.parse(DEFAULT_REQUEST_QUOTA_RESET_AT));
  });
});
