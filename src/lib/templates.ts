// Message builder templates. Each playbook's builder is described here as data:
// its fields, how the message is composed, and which warnings to show.
// The same code renders the default preview on the server (works without JavaScript)
// and updates it live in the browser.

export type Values = Record<string, string>;

export interface Option {
  value: string;
  label: string;
}

export interface Field {
  name: string;
  label: string;
  type: 'text' | 'select' | 'radio';
  options?: Option[];
  placeholder?: string;
  hint?: string;
  tag?: 'required' | 'optional';
  /** For fields that only apply in some cases. Return null to hide the field. */
  dynamic?: (v: Values) => { label: string; placeholder: string } | null;
  /** Clear this field when the named field changes (stale text never carries over). */
  resetWhen?: string;
}

export interface Template {
  /** Button text; defaults to "Copy message". */
  copyLabel?: string;
  /** Show the live word count. Only for builders with a length tip. */
  showCount?: boolean;
  fields: Field[];
  defaults: Values;
  compose: (v: Values) => string;
  warnings: (v: Values) => string[];
}

/* ---------- helpers ---------- */

const val = (v: Values, k: string) => (v[k] ?? '').trim();
const ph = (value: string, label: string) => value || `[${label}]`;
const stripEnd = (s: string) => s.trim().replace(/[.!?\s]+$/, '');
const sentence = (s: string) => {
  const t = s.trim();
  if (!t) return '';
  const capped = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.!?]$/.test(capped) ? capped : `${capped}.`;
};
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const hasBrackets = (text: string) => /\[[^\]]+\]/.test(text);

export function wordCount(text: string): number {
  return words(
    text
      .split('\n')
      .filter((l) => !l.startsWith('Subject:'))
      .join(' '),
  );
}

const CHANNEL: Field = {
  name: 'channel',
  label: 'Sending by',
  type: 'radio',
  options: [
    { value: 'email', label: 'Email' },
    { value: 'linkedin', label: 'LinkedIn message' },
  ],
};

/** Warning for a dynamic field that is showing but still empty. */
function dynamicWarnings(t: Template, v: Values): string[] {
  return t.fields
    .filter((f) => f.dynamic)
    .map((f) => ({ f, spec: f.dynamic!(v) }))
    .filter(({ f, spec }) => spec && !val(v, f.name))
    .map(({ spec }) => `Fill in "${spec!.label}", or pick a different option.`);
}

/* ---------- After a Recruiting Event ---------- */

const FOLLOWUP_EXTRA: Record<string, { label: string; placeholder: string }> = {
  question: { label: 'Your question', placeholder: 'e.g., what helped you most in your first year' },
  offered: { label: 'What you would like help with', placeholder: 'e.g., a 15-minute call about how you chose your team' },
  suggested: { label: 'Who they suggested you contact', placeholder: 'e.g., Sam Lee on the strategy team' },
};

const followup: Template = {
  defaults: { channel: 'email', ask: 'resource' },
  fields: [
    CHANNEL,
    { name: 'theirName', label: 'Their first name', type: 'text', placeholder: 'e.g., Jordan' },
    { name: 'event', label: 'Where you met', type: 'text', placeholder: 'e.g., the Marshall finance panel' },
    {
      name: 'detail',
      label: 'One specific thing they said that stuck with you',
      type: 'text',
      tag: 'required',
      hint: 'Write it so it finishes the sentence "What stuck with me was…"',
      placeholder: 'e.g., your advice to talk to people on more than one team',
    },
    {
      name: 'why',
      label: 'Why it mattered to you',
      type: 'text',
      tag: 'optional',
      placeholder: "e.g., I had only been looking at one team, so I'm widening my search",
    },
    {
      name: 'ask',
      label: 'Next step',
      type: 'select',
      options: [
        { value: 'resource', label: "Ask if they'd recommend a person or resource" },
        { value: 'question', label: 'Ask one specific question' },
        { value: 'offered', label: 'They offered to help: take them up on it' },
        { value: 'suggested', label: 'They suggested someone to contact' },
        { value: 'stay', label: "Say you'd like to stay in touch" },
        { value: 'none', label: 'No ask, just thanks' },
      ],
    },
    { name: 'extra', label: 'Details', type: 'text', dynamic: (v) => FOLLOWUP_EXTRA[v.ask] ?? null, resetWhen: 'ask' },
    { name: 'yourName', label: 'Your name', type: 'text' },
  ],
  compose(v) {
    const event = ph(stripEnd(val(v, 'event')), 'event');
    const extra = stripEnd(val(v, 'extra'));
    const lines: string[] = [];
    if (v.channel !== 'linkedin') lines.push(`Subject: Thanks for talking at ${event}`, '');
    lines.push(`Hi ${ph(val(v, 'theirName'), 'their first name')},`, '');

    const detail = val(v, 'detail') ? stripEnd(val(v, 'detail')) : '[the specific thing they said]';
    let opening = `Thanks for talking with me at ${event}. What stuck with me was ${detail}.`;
    const why = sentence(val(v, 'why'));
    if (why) opening += ` ${why}`;
    lines.push(opening);

    const asks: Record<string, string> = {
      stay: "I'd like to stay in touch, and I'll let you know how things go.",
      question: `If you have a minute, I'd like to ask you one thing: ${extra ? extra + '?' : '[your question]'}`,
      resource: "Is there anyone else you'd suggest I talk to, or anything I should read?",
      offered: `When we talked, you offered to help. Would you be open to ${extra ? extra + '?' : '[what you would like help with]?'}`,
      suggested: `Thanks also for suggesting I reach out to ${extra || '[name]'}. I'll contact them and let you know how it goes.`,
    };
    const ask = asks[v.ask] ?? '';
    if (ask) lines.push('', ask);

    lines.push('', v.channel === 'linkedin' ? 'Thanks again,' : 'Best,', ph(val(v, 'yourName'), 'your name'));
    return lines.join('\n');
  },
  warnings(v) {
    const msgs: string[] = [];
    if (!val(v, 'detail')) msgs.push('Add one specific detail. Without it, this reads like a message sent to everyone.');
    msgs.push(...dynamicWarnings(followup, v));
    if (hasBrackets(this.compose(v))) msgs.push('Fill in the [brackets] before sending.');
    return msgs;
  },
};

/* ---------- Cold Outreach ---------- */

const OUTREACH_LINK: Record<string, { label: string; placeholder: string }> = {
  mutual: { label: 'Who suggested you contact them', placeholder: 'e.g., Professor Lee' },
  recruiter: { label: 'The role or program you are interested in', placeholder: 'e.g., the summer analyst program' },
};

const OUTREACH_ASK_EXTRA: Record<string, { label: string; placeholder: string }> = {
  question: { label: 'Your question', placeholder: 'e.g., what skills mattered most when you switched into strategy' },
};

const outreach: Template = {
  showCount: true,
  defaults: { channel: 'email', link: 'none', ask: 'call' },
  fields: [
    CHANNEL,
    { name: 'theirName', label: 'Their first name', type: 'text', placeholder: 'e.g., Alex' },
    {
      name: 'link',
      label: 'Who you are contacting',
      type: 'select',
      options: [
        { value: 'none', label: 'No connection yet' },
        { value: 'alum', label: 'A USC alum' },
        { value: 'mutual', label: 'Suggested by a mutual contact' },
        { value: 'recruiter', label: 'A recruiter, about a role' },
      ],
    },
    { name: 'linkExtra', label: 'Details', type: 'text', dynamic: (v) => OUTREACH_LINK[v.link] ?? null, resetWhen: 'link' },
    {
      name: 'you',
      label: 'One line about you',
      type: 'text',
      hint: 'Finishes the sentence "I\'m [your name], …"',
      placeholder: 'e.g., a sophomore at USC studying business administration',
    },
    {
      name: 'why',
      label: 'Why this person',
      type: 'text',
      tag: 'required',
      hint: 'Finishes the sentence "I\'m reaching out because…" Make it about them, not just their employer.',
      placeholder: "e.g., you moved from audit into strategy consulting, and I'm trying to understand how people make that switch",
    },
    {
      name: 'ask',
      label: 'What you are asking for',
      type: 'select',
      options: [
        { value: 'call', label: 'A short call' },
        { value: 'question', label: 'One question, answered by message' },
        { value: 'process', label: 'What they look for (recruiters)' },
      ],
    },
    { name: 'askExtra', label: 'Details', type: 'text', dynamic: (v) => OUTREACH_ASK_EXTRA[v.ask] ?? null, resetWhen: 'ask' },
    { name: 'yourName', label: 'Your name', type: 'text' },
  ],
  compose(v) {
    const name = ph(val(v, 'yourName'), 'your name');
    const linkExtra = stripEnd(val(v, 'linkExtra'));
    const lines: string[] = [];

    if (v.channel !== 'linkedin') {
      const subjects: Record<string, string> = {
        none: 'Question about your path',
        alum: 'USC student with a question about your path',
        mutual: `${linkExtra || '[name]'} suggested I reach out`,
        recruiter: `Question about ${linkExtra || '[role]'}`,
      };
      lines.push(`Subject: ${subjects[v.link] ?? subjects.none}`, '');
    }

    lines.push(`Hi ${ph(val(v, 'theirName'), 'their first name')},`, '');

    const you = val(v, 'you') ? stripEnd(val(v, 'you')) : '[one line about you]';
    const intro: string[] = [`I'm ${name}, ${you}.`];
    if (v.link === 'alum') intro.push("I saw that you're a USC alum too.");
    if (v.link === 'mutual') intro.push(`${linkExtra || '[name]'} suggested I get in touch.`);
    if (v.link === 'recruiter') intro.push(`I'm interested in ${linkExtra || '[the role]'}.`);
    const why = val(v, 'why') ? stripEnd(val(v, 'why')) : '[why this person, specifically]';
    intro.push(`I'm reaching out because ${why}.`);
    lines.push(intro.join(' '), '');

    const q = stripEnd(val(v, 'askExtra'));
    const asks: Record<string, string> = {
      call: 'Would you be open to a 15-minute call?',
      question: `Could I ask you one question: ${q ? q + '?' : '[your question]?'}`,
      process: 'Could you share what you look for in candidates for this role?',
    };
    lines.push(`${asks[v.ask] ?? asks.call} No problem if now isn't a good time.`);

    lines.push('', v.channel === 'linkedin' ? 'Thanks,' : 'Best,', name);
    return lines.join('\n');
  },
  warnings(v) {
    const msgs: string[] = [];
    const why = val(v, 'why');
    if (!why) msgs.push("Add why you're contacting this person specifically. This is what earns a reply.");
    else if (words(why) < 8) msgs.push('Make "Why this person" more specific: what about their path or work connects to your question?');
    msgs.push(...dynamicWarnings(outreach, v));
    const text = this.compose(v);
    if (hasBrackets(text)) msgs.push('Fill in the [brackets] before sending.');
    if (wordCount(text) > 150) msgs.push('This is getting long. Cut it so it reads in under a minute.');
    return msgs;
  },
};

/* ---------- LinkedIn: turn research into a reason ---------- */

const research: Template = {
  copyLabel: 'Copy note',
  defaults: {},
  fields: [
    { name: 'role', label: 'The role or path you are exploring', type: 'text', placeholder: 'e.g., corporate finance at a tech company' },
    {
      name: 'observation',
      label: 'What you noticed in their path',
      type: 'text',
      tag: 'required',
      hint: 'Finishes the sentence "I\'m reaching out because you…"',
      placeholder: 'e.g., moved from audit into corporate development after a few years',
    },
    {
      name: 'question',
      label: 'What you want to understand',
      type: 'text',
      tag: 'required',
      hint: 'Finishes the sentence "I\'d like to understand…"',
      placeholder: 'e.g., what skills made that move possible',
    },
  ],
  compose(v) {
    const role = stripEnd(val(v, 'role')) || '[the role you are exploring]';
    const obs = stripEnd(val(v, 'observation')) || '[what you noticed]';
    const q = stripEnd(val(v, 'question')) || '[your question]';
    return [
      'Research note',
      `Exploring: ${role}`,
      `What I noticed: ${obs}`,
      `My question: ${q}`,
      '',
      'Your reason to reach out',
      '(Paste this into "Why this person" in Reach Out to Someone New)',
      '',
      `you ${obs}, and since I'm exploring ${role}, I'd like to understand ${q}.`,
    ].join('\n');
  },
  warnings(v) {
    const msgs: string[] = [];
    if (!val(v, 'observation')) msgs.push('Add one specific thing you noticed in their path. This is your reason to reach out.');
    if (!val(v, 'question')) msgs.push("Add the question you want answered. Pick one their profile doesn't already answer.");
    if (msgs.length === 0 && hasBrackets(this.compose(v))) msgs.push('Fill in the [brackets].');
    return msgs;
  },
};

/* ---------- Before a Career Fair: 20-second intro ---------- */

const intro: Template = {
  showCount: true,
  copyLabel: 'Copy intro',
  defaults: {},
  fields: [
    { name: 'yourName', label: 'Your name', type: 'text' },
    {
      name: 'you',
      label: 'Who you are',
      type: 'text',
      hint: 'Finishes the sentence "Hi, I\'m [your name], …"',
      placeholder: 'e.g., a sophomore at USC studying business administration',
    },
    {
      name: 'want',
      label: "What you're looking for",
      type: 'text',
      hint: 'Finishes the sentence "I\'m looking for…"',
      placeholder: 'e.g., a summer internship in marketing',
    },
    {
      name: 'fit',
      label: 'One thing you did that shows fit',
      type: 'text',
      tag: 'required',
      hint: 'Something you did, not a trait. Finishes the sentence "…and I…"',
      placeholder: "e.g., I led a class project on how a company could grow its customer base",
    },
    {
      name: 'question',
      label: 'Your question for them',
      type: 'text',
      tag: 'required',
      hint: "One their website doesn't answer.",
      placeholder: 'e.g., what do interns work on in their first month',
    },
  ],
  compose(v) {
    const name = ph(val(v, 'yourName'), 'your name');
    const you = stripEnd(val(v, 'you')) || '[who you are]';
    const want = stripEnd(val(v, 'want')) || "[what you're looking for]";
    const fit = stripEnd(val(v, 'fit')) || '[one thing you did]';
    const q = stripEnd(val(v, 'question'));
    const question = q ? `${q.charAt(0).toUpperCase()}${q.slice(1)}?` : '[your question]?';
    return `Hi, I'm ${name}, ${you}. I'm looking for ${want}, and ${fit}. ${question}`;
  },
  warnings(v) {
    const msgs: string[] = [];
    if (!val(v, 'fit')) msgs.push('Add one thing you did. A trait like "hardworking" is easy to forget.');
    if (!val(v, 'question')) msgs.push("Add one question their website doesn't answer.");
    const text = this.compose(v);
    if (msgs.length === 0 && hasBrackets(text)) msgs.push('Fill in the [brackets].');
    if (wordCount(text) > 55) msgs.push('This is over 55 words, which is more than about 20 seconds out loud. Say it once; if it feels long, trim it.');
    return msgs;
  },
};

/* ---------- Tailor Your Resume: requirement-to-proof plan ---------- */

const REQ_EXAMPLES = [
  ['e.g., data analysis', 'e.g., analyzed survey results for a class project on campus dining'],
  ['e.g., working with clients', 'e.g., handled customer questions at a part-time retail job'],
  ['e.g., Excel', 'e.g., built the budget tracker for a club with a $5,000 budget'],
];

const tailor: Template = {
  copyLabel: 'Copy plan',
  defaults: {},
  fields: [
    { name: 'role', label: 'Role you are applying for', type: 'text', placeholder: 'e.g., marketing intern' },
    ...[1, 2, 3].flatMap((n) => [
      {
        name: `req${n}`,
        label: `Requirement ${n}`,
        type: 'text' as const,
        tag: n === 1 ? ('required' as const) : ('optional' as const),
        hint: n === 1 ? 'Copy it from the posting: listed first, repeated, or marked required.' : undefined,
        placeholder: REQ_EXAMPLES[n - 1][0],
      },
      {
        name: `ev${n}`,
        label: `Your proof for requirement ${n}`,
        type: 'text' as const,
        hint: n === 1 ? 'Something you did. Include a number only if it is accurate and shows the result.' : undefined,
        placeholder: REQ_EXAMPLES[n - 1][1],
      },
    ]),
  ],
  compose(v) {
    const role = stripEnd(val(v, 'role')) || '[role]';
    const lines = [`Tailoring plan: ${role}`];
    const rows = [1, 2, 3].filter((n) => val(v, `req${n}`) || val(v, `ev${n}`));
    const list = rows.length ? rows : [1];
    list.forEach((n, i) => {
      const req = stripEnd(val(v, `req${n}`)) || '[requirement]';
      const ev = stripEnd(val(v, `ev${n}`));
      lines.push('', `${i + 1}. They want: ${req}`);
      if (ev || !rows.length) {
        lines.push(`   Your proof: ${ev || '[your proof]'}`);
        lines.push('   Is it easy to spot on your resume?');
      } else {
        lines.push("   Your proof: none yet. Show a related skill if you have one, and don't claim this one.");
      }
    });
    lines.push(
      '',
      "Then: make sure your strongest matches stand out, use the posting's words where they're accurate, and trim bullets that match nothing if you need space.",
    );
    return lines.join('\n');
  },
  warnings(v) {
    const msgs: string[] = [];
    if (!val(v, 'req1')) msgs.push('Add at least one requirement from the posting.');
    [1, 2, 3].forEach((n) => {
      const req = val(v, `req${n}`);
      const ev = val(v, `ev${n}`);
      if (req && !ev) msgs.push(`No direct proof for "${stripEnd(req)}" yet. That's fine. Think about a related skill, and don't claim this one.`);
      if (ev && !req) msgs.push(`Add the requirement that proof ${n} answers.`);
    });
    return msgs;
  },
};

/* ---------- Interview Answers: behavioral story ---------- */

const story: Template = {
  showCount: true,
  copyLabel: 'Copy answer',
  defaults: {},
  fields: [
    { name: 'question', label: 'The question', type: 'text', tag: 'optional', placeholder: 'e.g., Tell me about a time you solved a problem' },
    {
      name: 'situation',
      label: 'The situation',
      type: 'text',
      hint: 'One or two sentences: where you were and what was at stake.',
      placeholder: "e.g., Two weeks before our club's career night, half our speakers cancelled",
    },
    {
      name: 'action',
      label: 'What you did and decided',
      type: 'text',
      tag: 'required',
      hint: 'Your own steps and choices, even if it was a team effort.',
      placeholder: 'e.g., I called alumni from our member list and booked three replacements in four days',
    },
    {
      name: 'why',
      label: 'Why you did it that way',
      type: 'text',
      tag: 'optional',
      hint: 'Finishes the sentence "…because…"',
      placeholder: 'e.g., they were the fastest people to reach',
    },
    {
      name: 'result',
      label: 'The result',
      type: 'text',
      tag: 'required',
      hint: "What changed. If it didn't go well, say so.",
      placeholder: 'e.g., we held the event as planned and 60 students came',
    },
    {
      name: 'takeaway',
      label: 'What you learned',
      type: 'text',
      tag: 'optional',
      placeholder: 'e.g., now I keep a backup list for every event',
    },
  ],
  compose(v) {
    const lines: string[] = [];
    const q = stripEnd(val(v, 'question'));
    if (q) lines.push(`Question: ${sentence(val(v, 'question'))}`, '');
    const situation = sentence(val(v, 'situation')) || '[The situation.]';
    const action = stripEnd(val(v, 'action')) || '[What you did and decided]';
    const why = stripEnd(val(v, 'why'));
    const result = sentence(val(v, 'result')) || '[The result.]';
    const parts = [situation, why ? `${action}, because ${why}.` : `${action}.`, result];
    const takeaway = sentence(val(v, 'takeaway'));
    if (takeaway) parts.push(takeaway);
    lines.push(parts.join(' '));
    return lines.join('\n');
  },
  warnings(v) {
    const msgs: string[] = [];
    const action = val(v, 'action');
    if (!action) msgs.push("Add what you did. That's the center of the answer.");
    else {
      if (/\b(responsible for|in charge of|my duties|tasked with)\b/i.test(action)) msgs.push('Tip: that phrase is fine, but also say the specific steps you took and what you decided.');
    }
    if (!val(v, 'result')) msgs.push("Add the result. If it didn't go well, say so, and add what you learned.");
    if (words(val(v, 'situation')) > 40) msgs.push('The situation is long. Keep it brief so most of the answer is what you did.');
    if (wordCount(this.compose(v)) > 250) msgs.push('This is a long answer. Say it out loud once; if it drags, shorten the situation first.');
    return msgs;
  },
};

/* ---------- After an Interview ---------- */

const INTERVIEW_DETAIL: Record<string, { label: string; placeholder: string }> = {
  thanks: { label: 'Something specific you discussed', placeholder: 'e.g., how new analysts get feedback in their first month' },
  status: { label: "When they said you'd hear back (blank if they didn't say)", placeholder: 'e.g., by the end of the month' },
  rejection: { label: 'Something you enjoyed learning about (optional)', placeholder: "e.g., the team's work with healthcare clients" },
  feedback: { label: 'Something you enjoyed learning about (optional)', placeholder: "e.g., the team's work with healthcare clients" },
  offer: { label: 'When they need your answer (optional)', placeholder: 'e.g., by next Friday' },
};

const INTERVIEW_EXTRA: Record<string, { label: string; placeholder: string }> = {
  thanks: { label: 'Why it stuck with you (optional)', placeholder: "e.g., that's the kind of team I'm looking for" },
  status: { label: 'Any news to share (optional)', placeholder: 'e.g., I have another offer and need to answer by the 15th' },
  offer: { label: 'A question about the offer (optional)', placeholder: 'e.g., when would the start date be' },
};

const interview: Template = {
  defaults: { type: 'thanks' },
  fields: [
    {
      name: 'type',
      label: 'Your situation',
      type: 'select',
      options: [
        { value: 'thanks', label: 'Thank-you after the interview' },
        { value: 'status', label: 'Their timeline has passed' },
        { value: 'rejection', label: 'They said no' },
        { value: 'feedback', label: 'They said no: also ask for feedback' },
        { value: 'offer', label: 'They made an offer' },
      ],
    },
    { name: 'theirName', label: 'Their first name', type: 'text', placeholder: 'e.g., Jordan' },
    { name: 'role', label: 'The role', type: 'text', placeholder: 'e.g., summer analyst' },
    { name: 'detail', label: 'Details', type: 'text', dynamic: (v) => INTERVIEW_DETAIL[v.type] ?? null, resetWhen: 'type' },
    { name: 'extra', label: 'More', type: 'text', dynamic: (v) => INTERVIEW_EXTRA[v.type] ?? null, resetWhen: 'type' },
    { name: 'yourName', label: 'Your name', type: 'text' },
  ],
  compose(v) {
    const type = v.type || 'thanks';
    const role = ph(stripEnd(val(v, 'role')), 'role');
    const detail = stripEnd(val(v, 'detail'));
    const extra = stripEnd(val(v, 'extra'));
    const lines: string[] = [];
    const subjects: Record<string, string> = {
      thanks: `Thank you, ${role} interview`,
      status: `Following up on the ${role} role`,
      rejection: `Thank you, ${role}`,
      feedback: `Thank you, ${role}`,
      offer: `Offer for the ${role} role`,
    };
    lines.push(`Subject: ${subjects[type] ?? subjects.thanks}`, '', `Hi ${ph(val(v, 'theirName'), 'their first name')},`, '');
    if (type === 'status') {
      lines.push(
        detail
          ? `I'm following up on my interview for the ${role} role. You mentioned I'd hear back ${detail}, so I wanted to check if there's an update on the timeline.`
          : `I'm following up on my interview for the ${role} role and wanted to check if there's an update on next steps.`,
      );
      const news = sentence(extra);
      lines.push('', `${news ? news + ' ' : ''}I'm still interested and happy to send anything else you need.`);
    } else if (type === 'rejection' || type === 'feedback') {
      const learned = detail ? ` I enjoyed learning about ${detail}.` : '';
      lines.push(`Thank you for letting me know, and for the time you spent with me. I understand the decision.${learned}`, '');
      lines.push(
        type === 'feedback'
          ? "I'd like to stay in touch. If you have a minute, any feedback on how I could be a stronger candidate would help."
          : "I'd like to stay in touch.",
      );
    } else if (type === 'offer') {
      lines.push(`Thank you so much for the offer for the ${role} role. I really appreciate the opportunity, and I enjoyed getting to know the team.`);
      const asks: string[] = [];
      if (extra) asks.push(`I have one question before I decide: ${extra}?`);
      if (detail) asks.push(`Could you ${extra ? 'also ' : ''}confirm that you need my answer ${detail}?`);
      lines.push('', [...asks, asks.length ? "I'll be in touch soon." : "I'll be in touch soon with my answer."].join(' '));
    } else {
      let opening = `Thank you for talking with me about the ${role} role. I enjoyed our conversation about ${detail || '[something specific you discussed]'}.`;
      const why = sentence(extra);
      if (why) opening += ` ${why}`;
      lines.push(opening, '', "I'd be glad to share anything else that would help.");
    }
    lines.push('', 'Best,', ph(val(v, 'yourName'), 'your name'));
    return lines.join('\n');
  },
  warnings(v) {
    const type = v.type || 'thanks';
    const msgs: string[] = [];
    if (type === 'thanks' && !val(v, 'detail'))
      msgs.push('Add one specific thing you discussed. Without it, this reads like a note sent to everyone.');
    if (type === 'status' && !val(v, 'detail'))
      msgs.push('No timeline given? Send this about a week after the interview, not sooner.');
    if (hasBrackets(this.compose(v))) msgs.push('Fill in the [brackets] before sending.');
    if (wordCount(this.compose(v)) > 150) msgs.push('This is getting long. Cut it so it reads in under a minute.');
    return msgs;
  },
};

export const TEMPLATES: Record<string, Template> = { followup, outreach, research, intro, tailor, story, interview };
