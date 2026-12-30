export const languages = ['vi', 'en'] as const;
export type Language = (typeof languages)[number];
export const navigation = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const;
export type Section = (typeof navigation)[number];
export type Page = Section | 'detail' | 'missing';

export const segment = {
  vi: { home: '', about: 'gioi-thieu', experience: 'kinh-nghiem', projects: 'du-an', skills: 'ky-nang', contact: 'lien-he' },
  en: { home: '', about: 'about', experience: 'experience', projects: 'projects', skills: 'skills', contact: 'contact' },
} as const satisfies Record<Language, Record<Section, string>>;

export function pageUrl(language: Language, page: Page, slug?: string): string {
  const section = page === 'detail' ? segment[language].projects : page === 'missing' ? '404' : segment[language][page];
  return '/' + [language, section, page === 'detail' ? slug : undefined].filter(Boolean).join('/');
}
