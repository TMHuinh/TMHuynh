import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { PageHeading } from '../../components/page-heading/page-heading';

@Component({
  selector: 'app-missing',
  imports: [RouterLink, PageHeading],
  templateUrl: './missing.html',
  styleUrl: './missing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Missing {
  protected readonly site = inject(SiteService);
}
