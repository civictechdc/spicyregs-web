// Site-wide content constants — mirrors the props from the source design
// (eventDate, contactEmail, showStamp) plus the mail subjects each CTA opened.

export const CONTACT_EMAIL = 'hack2025@civictechdc.org';
export const EVENT_DATE = 'Saturday, Sep 12, 2026';
export const SHOW_STAMP = true;

/** Luma registration page for the hackathon — where "Attend" CTAs go. */
export const EVENT_URL = 'https://luma.com/vu8ktr9y';

/** SpicyRegs source code. */
export const GITHUB_URL = 'https://github.com/civictechdc/spicy-regs';

/** The live SpicyRegs portal. */
export const PORTAL_URL = 'https://app.spicy-regs.dev';

/** Build a mailto: href with an encoded subject line. */
export function mailto(subject: string, email: string = CONTACT_EMAIL): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

/** The six CTA destinations, matching the original DCLogic mail() handlers. */
export const MAIL = {
  partner: mailto('Product-owner judge — Civic Hack DC Part 2'),
  useCase: mailto('Use case — SpicyRegs'),
  judge: mailto('Judge or advisor — Civic Hack DC Part 2'),
  sponsor: mailto('Sponsor or partner — Civic Hack DC Part 2'),
  build: mailto('Join a build team — Civic Hack DC Part 2'),
} as const;
