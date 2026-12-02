// Small inline line icons (no icon font or CDN). Each value is the inside of a
// 24x24 SVG drawn with stroke="currentColor". Keyed by playbook file name for Home.

export const PLAYBOOK_ICONS: Record<string, string> = {
  'before-a-career-fair':
    '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.9.4 5 2.8 5 5.8"/>',
  'cold-outreach': '<path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
  linkedin: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  'tailor-your-resume':
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  'interview-answers':
    '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3"/>',
  'after-a-recruiting-event':
    '<circle cx="10" cy="8" r="3.5"/><path d="M3 20c0-3.6 3.1-6.5 7-6.5 1.3 0 2.5.3 3.5.8"/><path d="M19 15v6M16 18h6"/>',
  'after-an-interview': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
};

// Fallback for a future playbook that has no icon yet.
export const DEFAULT_ICON = '<path d="M5 12h14M13 6l6 6-6 6"/>';

export const ICONS = {
  classCap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

export const svg = (inner: string, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
