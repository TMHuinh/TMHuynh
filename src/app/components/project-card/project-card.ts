import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatMonth } from '../../core/dates';
import { SiteService } from '../../services/site.service';
import { Tags } from '../tags/tags';
import type { projects } from '../../core/projects';

type Project = (typeof projects)[number];

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, Tags],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly headingLevel = input<2 | 3>(2);
  readonly summary = input<string>();
  protected readonly site = inject(SiteService);
  protected readonly month = formatMonth;
}
