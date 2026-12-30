import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';

@Component({
  selector: 'app-social-links',
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialLinks {
  readonly includeEmail = input(false);
  protected readonly profile = profile;
  protected readonly site = inject(SiteService);
}
