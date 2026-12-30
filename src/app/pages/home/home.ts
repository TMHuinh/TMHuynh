import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile, skills } from '../../core/profile';
import { projects } from '../../core/projects';
import { SiteService } from '../../services/site.service';
import { ProjectCard } from '../../components/project-card/project-card';
import { Timeline } from '../../components/timeline/timeline';
import { SocialLinks } from '../../components/social-links/social-links';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCard, Timeline, SocialLinks],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
  protected readonly projects = projects.slice(0, 2);
  protected readonly skills = skills;
  protected readonly developmentTools = [...skills.tools, ...skills.devops].join(', ');
}
