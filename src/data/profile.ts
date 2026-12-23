import type { IconName } from './icons';

/** Text and links of the homepage. The legal texts live in src/pages/. */
export const profile = {
  name: 'Adrian Grimm',
  roles: ['Software engineer and architect', 'Scrum product owner and Scrum master'],
  intro:
    'I design and build software, and I help Scrum teams deliver it as product owner or Scrum master.',
  description: 'Adrian Grimm, software engineer and architect, Scrum product owner and Scrum master.',
  jobTitle: 'Software Engineer and Architect',
  email: 'contact@adrian-grimm.net',
};

/** `label` is not displayed: screen readers announce it, and browsers show it on hover. */
export const links: { label: string; icon: IconName; href: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/adriangrimm/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/Adrian-Grimm' },
  { label: 'Mastodon', icon: 'mastodon', href: 'https://mastodon.social/@GrimmA' },
  { label: 'Xing', icon: 'xing', href: 'https://www.xing.com/profile/Adrian_Grimm2' },
  { label: 'Blog', icon: 'rss', href: 'https://blog.cursorbeat.dev' },
  { label: 'CursorBeat', icon: 'cursorbeat', href: 'https://www.cursorbeat.dev' },
];
