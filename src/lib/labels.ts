export const STAGES = {
  explore: 'Explore',
  discover: 'Discover',
  network: 'Network',
  apply: 'Apply',
  interview: 'Interview',
  'follow-up': 'Follow up',
} as const;

export type Stage = keyof typeof STAGES;

// Home page. Each entry names its playbook by file name (the id). Home shows an
// entry as a link only when that playbook exists, so a future playbook appears
// here automatically once its .mdx file is added: no broken links, no placeholders.
// Future ids: before-a-career-fair, tailor-your-resume, interview-answers, after-an-interview.

export interface Situation {
  label: string;
  playbook: string;
}

export const ABOUT_TO: Situation[] = [
  { label: 'Go to a career fair or networking event', playbook: 'before-a-career-fair' },
  { label: "Message someone I haven't met", playbook: 'cold-outreach' },
  { label: 'Research a career, company or person', playbook: 'linkedin' },
  { label: 'Apply to a posting', playbook: 'tailor-your-resume' },
  { label: 'Have an interview', playbook: 'interview-answers' },
];

export const JUST_DID: Situation[] = [
  { label: 'Met someone at a career fair, info session or class event', playbook: 'after-a-recruiting-event' },
  { label: 'Had an interview', playbook: 'after-an-interview' },
];

// From class to recruiting: the map in CLAUDE.md. `playbook` lists candidates in
// order; the first one that exists becomes the row's link. No guest speaker names.
export interface ClassRow {
  activity: string;
  skill: string;
  useFor: string;
  playbook: string[];
}

export const CLASS_MAP: ClassRow[] = [
  {
    activity: 'Internship-fit pitch and elevator pitch',
    skill: 'Say who you are, what you want and why you fit, in under a minute',
    useFor: 'Introductions at events, the first line of outreach, "tell me about yourself"',
    playbook: ['before-a-career-fair', 'cold-outreach'],
  },
  {
    activity: 'Impromptu presentations on a random topic',
    skill: 'Pick an answer, give reasons, land it, with no prep',
    useFor: 'Interview questions you did not expect, Q&A',
    playbook: ['interview-answers'],
  },
  {
    activity: 'Group presentations and Q&A',
    skill: 'Structure a message, handle questions',
    useFor: 'Interviews, employer presentations',
    playbook: ['interview-answers'],
  },
  {
    activity: 'Networking session',
    skill: 'Start a conversation with someone you do not know',
    useFor: 'Career fairs, info sessions, then following up',
    playbook: ['before-a-career-fair', 'after-a-recruiting-event'],
  },
  {
    activity: 'Team exercise with assigned roles',
    skill: 'Communication changes with role and power',
    useFor: 'Writing differently to a recruiter, a senior leader and a peer; teamwork stories for behavioral interviews',
    playbook: ['cold-outreach'],
  },
  {
    activity: 'Guest speakers',
    skill: 'People who offer to help are warm contacts',
    useFor: 'Following up with them the same week',
    playbook: ['after-a-recruiting-event'],
  },
  {
    activity: 'Resume and cover letter workshop',
    skill: 'A solid base resume',
    useFor: 'Tailoring it to one posting',
    playbook: ['tailor-your-resume'],
  },
  {
    activity: 'Mock interviews',
    skill: 'Answering under pressure',
    useFor: 'Preparing stories for real interviews',
    playbook: ['interview-answers'],
  },
];

export const PILLARS = {
  apply: 'Applies BUAD 302 skills',
  expand: 'Beyond BUAD 302',
} as const;
