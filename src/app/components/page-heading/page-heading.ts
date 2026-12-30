import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';

@Component({
  selector: 'app-page-heading',
  imports: [RouterLink],
  templateUrl: './page-heading.html',
  styleUrl: './page-heading.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeading {
  readonly title = input.required<string>();
  readonly description = input<string>();
  protected readonly site = inject(SiteService);
}
