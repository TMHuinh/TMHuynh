import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input } from '@angular/core';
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
  readonly headingLevel = input<2 | 3>(2);
  readonly points = input<Readonly<Record<(typeof experience)[number]['id'], readonly string[]>>>();
  protected readonly site = inject(SiteService);
  protected readonly experience = experience;
  protected readonly profile = profile;
  protected readonly month = formatMonth;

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
        }, { rootMargin: '0px 0px -40px' });

        nativeElement.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));
        destroy.onDestroy(() => observer.disconnect());
      },
    });
  }
}
