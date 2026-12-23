import type { IconName } from './icons';

/** Text and links of the homepage. The legal texts live in src/pages/. */
export const profile = {
  name: 'Adrian Grimm',
  roles: ['Software Engineer and Architect', 'Scrum Product Owner and Scrum Master'],
  intro:
    'I design and build software, and I help Scrum teams deliver it as Product Owner or Scrum Master.',
  description: 'Adrian Grimm, Software Engineer and Architect, Scrum Product Owner and Scrum Master.',
  jobTitle: 'Software Engineer and Architect',
  email: 'contact@adrian-grimm.net',
};

/** `label` appears on hover and keyboard focus, and screen readers announce it. */
export const links: { label: string; icon: IconName; href: string }[] = [
  { label: 'Email', icon: 'email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/adriangrimm/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/Adrian-Grimm' },
  { label: 'Mastodon', icon: 'mastodon', href: 'https://mastodon.social/@GrimmA' },
  { label: 'Xing', icon: 'xing', href: 'https://www.xing.com/profile/Adrian_Grimm2' },
  { label: 'Blog', icon: 'blog', href: 'https://blog.cursorbeat.dev' },
  { label: 'CursorBeat', icon: 'cursorbeat', href: 'https://www.cursorbeat.dev' },
];
