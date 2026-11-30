// "By industry" page: one row per field. Keep every cell evergreen:
// no dates, deadlines, recruiting windows, firm names, salaries or numbers.
// Say where to check, not when. Formats are "common", never required.
// `playbooks` names two existing playbooks by file name; missing ones are skipped.

export interface Industry {
  name: string;
  roles: string;
  formats: string;
  differs: string;
  check: string;
  playbooks: [string, string];
}

export const INDUSTRIES: Industry[] = [
  {
    name: 'Consulting',
    roles: 'Business analyst, associate consultant, strategy or operations roles',
    formats: 'Common formats may include behavioral questions and case interviews, where you work through a business problem out loud.',
    differs: "If an employer uses case interviews, practice them separately, and check the firm's careers page for any guidance it publishes. This site covers the behavioral side.",
    check: "Each firm's careers page, the USC Career Center, and students a year ahead of you in consulting clubs.",
    playbooks: ['interview-answers', 'before-a-career-fair'],
  },
  {
    name: 'Investment banking',
    roles: 'Analyst roles in banking groups, sales and trading, research',
    formats:
      'Common formats may include behavioral questions. Some interviews may also include technical questions, such as accounting or valuation. Ask the recruiter how many rounds to expect.',
    differs: 'Recruiting can start earlier than in many fields, so check timelines well before you plan to apply. If technical questions are likely, prepare them separately.',
    check: "Each bank's careers page, the USC Career Center, and finance club members who recruited recently.",
    playbooks: ['cold-outreach', 'interview-answers'],
  },
  {
    name: 'Corporate finance',
    roles: 'Financial planning and analysis (FP&A), treasury, corporate development, rotational finance programs',
    formats: 'Often mostly behavioral. Some employers add accounting, Excel or short case questions.',
    differs: 'Larger companies may run structured programs, while smaller ones may hire as needs come up. Ask which applies.',
    check: 'Company careers pages, the USC Career Center, and alumni in finance roles at companies you like.',
    playbooks: ['tailor-your-resume', 'interview-answers'],
  },
  {
    name: 'Technology (business roles)',
    roles: 'Product management, product marketing, business operations, sales, data or business analyst',
    formats: 'Common formats may include behavioral questions and product questions, such as how you would improve a product. Data roles may add a technical exercise.',
    differs: 'Be ready to explain how you think about users and products, not only your results.',
    check: 'Company careers pages, the USC Career Center, and people one or two years into the role.',
    playbooks: ['linkedin', 'interview-answers'],
  },
  {
    name: 'Healthcare (business roles)',
    roles: 'Hospital operations or administration, healthcare consulting, business roles at pharma, biotech or health tech companies',
    formats: 'Often mostly behavioral. Consulting-style roles may add case questions.',
    differs: 'Hospital systems, consulting firms and startups can hire very differently. Pick the type you want, then research how it hires.',
    check: "Each organization's careers page, the USC Career Center, and alumni at the type of organization you want.",
    playbooks: ['linkedin', 'tailor-your-resume'],
  },
  {
    name: 'Entertainment and media',
    roles: 'Development, marketing, content strategy, agency assistant or trainee programs, production',
    formats: 'Often behavioral and conversational. Some roles may ask for a writing sample or ideas about their content.',
    differs: 'Contacts and referrals can play a large role, alongside postings. Know their recent work before you reach out.',
    check: 'Company careers pages, the USC Career Center, and people you meet at industry events.',
    playbooks: ['cold-outreach', 'after-a-recruiting-event'],
  },
  {
    name: 'Other fields',
    roles: 'Any role',
    formats: 'Often behavioral. Ask the recruiter what to expect.',
    differs: 'Use the seven playbooks as they are.',
    check: "The employer's careers page and the USC Career Center.",
    playbooks: ['interview-answers', 'after-an-interview'],
  },
];
