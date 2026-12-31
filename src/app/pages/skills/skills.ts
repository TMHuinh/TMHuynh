import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';
import { PageHeading } from '../../components/page-heading/page-heading';
import { SkillGroups } from '../../components/skill-groups/skill-groups';

@Component({
  selector: 'app-skills',
  imports: [PageHeading, SkillGroups],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly site = inject(SiteService);
}
