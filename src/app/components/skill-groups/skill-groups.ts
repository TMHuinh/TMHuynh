import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { skills } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-skill-groups',
  imports: [Tags],
  templateUrl: './skill-groups.html',
  styleUrl: './skill-groups.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillGroups {
  readonly headingLevel = input<2 | 3>(2);
  readonly personalOnly = input(false);
  readonly combineTesting = input(false);
  protected readonly site = inject(SiteService);
  protected readonly groups = computed(() => {
    const { skillGroups, softSkills, englishLevel } = this.site.text().SKILLS_PAGE;
    const combine = this.combineTesting();
    const technical = this.personalOnly() ? [] : (Object.keys(skills) as (keyof typeof skills)[])
      .filter(name => !combine || name !== 'testing')
      .map(name => ({
        name,
        label: name === 'devops' && !combine ? skillGroups.devopsOnly : skillGroups[name],
        tags: name === 'devops' && combine ? [...skills.devops, ...skills.testing] : skills[name],
        appearance: combine ? 'home-skills' as const : 'skills' as const,
      }));

    return [
      ...technical,
      { name: 'soft' as const, label: skillGroups.soft, tags: softSkills, appearance: 'compact' as const },
      { name: 'languages' as const, label: skillGroups.languages, description: englishLevel },
    ];
  });
}
