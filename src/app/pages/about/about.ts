import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';
import { profile } from '../../core/profile';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { PageHeading } from '../../components/page-heading/page-heading';
import { EducationCards } from '../../components/education-cards/education-cards';
import { SkillGroups } from '../../components/skill-groups/skill-groups';

@Component({
  selector: 'app-about',
  imports: [PageHeading, ContactCta, EducationCards, SkillGroups],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
}
