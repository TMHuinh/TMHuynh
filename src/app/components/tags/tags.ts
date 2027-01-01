import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const logos: Readonly<Partial<Record<string, string>>> = {
  Angular: 'angular',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  'React.js': 'react',
  'Vue.js': 'vue',
  'Node.js': 'node',
  'Express.js': 'express',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  Docker: 'docker',
  Git: 'git',
  GitHub: 'github',
};

const homeLogos: typeof logos = {
  ...logos,
  Java: 'java',
  HTML: 'html5',
  'CSS / SCSS': 'sass',
  Bootstrap: 'bootstrap',
  Supabase: 'supabase',
  'SQL Server': 'sqlserver',
  MariaDB: 'mariadb',
  Figma: 'figma',
  'Azure DevOps': 'azuredevops',
  Playwright: 'playwright',
};

@Component({
  selector: 'app-tags',
  templateUrl: './tags.html',
  styleUrl: './tags.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tags {
  readonly tags = input.required<readonly string[]>();
  readonly label = input('');
  readonly appearance = input<'compact' | 'stack' | 'skills' | 'home-skills'>('compact');
  protected readonly logos = computed(() => this.appearance() === 'home-skills' ? homeLogos : logos);
}
