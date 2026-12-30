import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skills } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { PageHeading } from '../../components/page-heading/page-heading';
import { Tags } from '../../components/tags/tags';

@Component({
  selector: 'app-skills',
  imports: [PageHeading, Tags],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly site = inject(SiteService);
  protected readonly groups = (Object.keys(skills) as (keyof typeof skills)[])
    .map(name => ({ name, items: skills[name] }));
}
