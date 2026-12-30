import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatMonth } from '../../core/dates';
import { SiteService } from '../../services/site.service';
import { PageHeading } from '../../components/page-heading/page-heading';
import { Tags } from '../../components/tags/tags';
import { Missing } from '../missing/missing';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, PageHeading, Tags, Missing],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  protected readonly site = inject(SiteService);
  protected readonly month = formatMonth;
}
