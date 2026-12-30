import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { SocialLinks } from '../social-links/social-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  private readonly document = inject(DOCUMENT);
  private readonly scroller = inject(ViewportScroller);

  protected backToTop(): void {
    this.document.getElementById('site-home')?.focus({ preventScroll: true });
    this.scroller.scrollToPosition([0, 0]);
  }
}
