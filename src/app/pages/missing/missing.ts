import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';

@Component({
  selector: 'app-missing',
  imports: [RouterLink],
  templateUrl: './missing.html',
  styleUrl: './missing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Missing {
  protected readonly site = inject(SiteService);
}
