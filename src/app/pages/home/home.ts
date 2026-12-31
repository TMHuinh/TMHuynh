import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../core/profile';
import { projects } from '../../core/projects';
import { SiteService } from '../../services/site.service';
import { ProjectCard } from '../../components/project-card/project-card';
import { Timeline } from '../../components/timeline/timeline';
import { SocialLinks } from '../../components/social-links/social-links';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { EducationCards } from '../../components/education-cards/education-cards';
import { SkillGroups } from '../../components/skill-groups/skill-groups';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCard, Timeline, SocialLinks, ContactCta, EducationCards, SkillGroups],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
  protected readonly nameBreak = profile.name.lastIndexOf(' ');
  protected readonly projects = projects.slice(0, 2);
}
