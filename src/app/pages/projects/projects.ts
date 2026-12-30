import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../services/site.service';
import { projects } from '../../core/projects';
import { ProjectCard } from '../../components/project-card/project-card';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { PageHeading } from '../../components/page-heading/page-heading';

@Component({
  selector: 'app-projects',
  imports: [PageHeading, ProjectCard, ContactCta],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly site = inject(SiteService);
  protected readonly projects = projects;
}
