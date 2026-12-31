import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import { PageHeading } from '../../components/page-heading/page-heading';
import { SocialLinks } from '../../components/social-links/social-links';

@Component({
  selector: 'app-contact',
  imports: [PageHeading, SocialLinks],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly profile = profile;
  protected readonly site = inject(SiteService);
  protected readonly status = signal<'copying' | 'copied' | 'copyError' | null>(null);
  private readonly document = inject(DOCUMENT);

  protected async copyEmail(): Promise<void> {
    if (this.status() === 'copying') return;
    this.status.set('copying');
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (!clipboard) {
        this.status.set('copyError');
        return;
      }
      await clipboard.writeText(profile.email);
      this.status.set('copied');
    } catch {
      this.status.set('copyError');
    }
  }
}
