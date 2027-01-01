import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { SocialLinks } from '../social-links/social-links';

@Component({
  selector: 'app-contact-cta',
  imports: [RouterLink, SocialLinks],
  templateUrl: './contact-cta.html',
  styleUrl: './contact-cta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCta {
  readonly compact = input(false);
  readonly description = input<string>();
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
}
