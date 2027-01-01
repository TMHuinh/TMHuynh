import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { profile } from '../../core/profile';

@Component({
  selector: 'app-about',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly site = inject(SiteService);
  protected readonly profile = profile;
  protected readonly nameBreak = profile.name.lastIndexOf(' ');
  protected readonly stack = [
    { id: 'frontend', technologies: 'Angular · React.js · Vue.js' },
    { id: 'backend', technologies: 'Node.js · Express.js' },
    { id: 'database', technologies: 'PostgreSQL · MongoDB' },
  ] as const;
  protected readonly journeyEmphasis = ['IUH', profile.employer, 'full stack'];

  constructor() {
    const { nativeElement } = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroy = inject(DestroyRef);

    afterNextRender({
      read: () => {
        if (typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(entries => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.classList.add('is-visible');
            observer.unobserve(target);
          }
        }, { rootMargin: '0px 0px -28px' });

        nativeElement.querySelectorAll('[data-about-reveal]').forEach(element => observer.observe(element));
        destroy.onDestroy(() => observer.disconnect());
      },
    });
  }

  protected emphasize(paragraph: string, term = ''): [string, string, string] {
    const index = term ? paragraph.indexOf(term) : -1;
    return index < 0 ? [paragraph, '', ''] : [paragraph.slice(0, index), term, paragraph.slice(index + term.length)];
  }
}
