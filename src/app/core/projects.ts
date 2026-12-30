import type vi from '../../../public/assets/i18n/vi.json';

interface Project {
  slug: keyof typeof vi.PROJECTS;
  name: string;
  kind: 'team' | 'individual';
  role: string;
  from: string;
  to: string;
  stack: readonly string[];
  demo: string;
  repositories: readonly { kind: 'repository' | 'frontend' | 'backend'; url: string }[];
  image?: string;
  labelPreview?: string;
}

export const projects: readonly Project[] = [
  {
    slug: 'seafood-provenance-system',
    name: 'Seafood Provenance System',
    kind: 'team',
    role: 'Full Stack Developer',
    from: '2026-08',
    to: '2026-12',
    stack: ['Vue.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Docker'],
    demo: 'https://seafood-provenance-system.vercel.app/',
    repositories: [{kind: 'repository', url: 'https://github.com/TMHuinh/seafood-provenance-system'}],
    image: '/assets/seafood.webp',
    labelPreview: '/assets/seafood-label-preview.webp',
  },
  {
    slug: 'electronics-shop-management',
    name: 'Electronics Shop Management Website',
    kind: 'individual',
    role: 'Full Stack Web Developer',
    from: '2025-10',
    to: '2025-11',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'SendGrid'],
    demo: 'https://huinhstore.vercel.app/',
    repositories: [
      {kind: 'frontend', url: 'https://github.com/TMHuinh/electronic-store-frontend'},
      {kind: 'backend', url: 'https://github.com/TMHuinh/electronic-store'},
    ],
    image: '/assets/electronics.webp',
  },
];
