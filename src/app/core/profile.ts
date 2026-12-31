export const profile = {
  name: 'Trương Minh Huynh',
  initials: 'TH',
  role: 'Full Stack Developer',
  email: 'huynhtruong260345@gmail.com',
  github: 'https://github.com/TMHuinh',
  linkedin: 'https://www.linkedin.com/in/huynh-tr%C6%B0%C6%A1ng-minh',
  resume: '/assets/CV-TruongMinhHuynh.pdf',
  employer: 'LaLoSolutions',
  employerUrl: 'https://lalosolution.com/',
} as const;

export const experience = [
  { id: 'developer', from: '2026-08', to: '2026-11', stack: ['Angular', 'TypeScript', 'REST APIs', 'i18n'] },
  { id: 'intern', from: '2026-05', to: '2026-08', stack: ['Angular', 'TypeScript', 'REST APIs', 'Safari / iOS'] },
] as const;

export const skills = {
  programming: ['Java', 'JavaScript', 'TypeScript', 'SQL'],
  frontend: ['Angular', 'React.js', 'Vue.js', 'HTML', 'CSS / SCSS', 'Bootstrap'],
  backend: ['Node.js', 'Express.js', 'REST APIs'],
  databases: ['MongoDB', 'PostgreSQL', 'Supabase', 'SQL Server', 'MariaDB'],
  tools: ['Git', 'GitHub', 'Figma'],
  devops: ['Azure DevOps', 'Docker'],
  testing: ['Playwright'],
} as const;


