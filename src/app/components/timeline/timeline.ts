import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { formatMonth } from '../../core/dates';
import { experience, profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-timeline',
  imports: [Tags],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Timeline {
  readonly compact = input(false);
  protected readonly site = inject(SiteService);
  protected readonly experience = experience;
  protected readonly profile = profile;
  protected readonly month = formatMonth;
}
