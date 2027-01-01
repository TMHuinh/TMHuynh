import { DOCUMENT, ViewportScroller } from '@angular/common';
import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, inject, Renderer2, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../core/profile';
import { navigation } from '../../core/urls';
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
  protected readonly links = navigation.slice(1);
  protected readonly year = new Date().getFullYear();
  // ponytail: Mirror page-end actions here until routes expose them as metadata.
  protected readonly showConnect = computed(() => !['about', 'experience', 'projects', 'contact'].includes(this.site.page()));
  protected readonly revealed = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly scroller = inject(ViewportScroller);
  private readonly groups = viewChildren<ElementRef<HTMLElement>>('revealGroup');

  constructor() {
    const renderer = inject(Renderer2);
    afterRenderEffect({
      read: onCleanup => {
        if (typeof IntersectionObserver === 'undefined') return;
        const groups = this.groups().map(group => group.nativeElement).filter(group => !group.classList.contains('is-revealed'));
        if (!groups.length) return;

        const threshold = .15;
        const observer = new IntersectionObserver(entries => {
          for (const { target, intersectionRatio } of entries) {
            if (intersectionRatio < threshold) continue;
            renderer.addClass(target, 'is-revealed');
            this.revealed.set(true);
            observer.unobserve(target);
          }
        }, { threshold });
        groups.forEach(group => observer.observe(group));
        onCleanup(() => observer.disconnect());
      },
    });
  }

  protected backToTop(): void {
    this.document.getElementById('site-home')?.focus({ preventScroll: true });
    this.scroller.scrollToPosition([0, 0]);
  }
}
