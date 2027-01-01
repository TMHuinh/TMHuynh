import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tags } from '../../components/tags/tags';
import { formatMonth } from '../../core/dates';
import { experience, profile } from '../../core/profile';
import { SiteService } from '../../services/site.service';
import copy from './experience-copy.json';

@Component({
  selector: 'app-experience',
  imports: [RouterLink, NgTemplateOutlet, Tags],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly site = inject(SiteService);
  protected readonly copy = copy;
  protected readonly profile = profile;
  protected readonly roles = experience;
  protected readonly month = formatMonth;
  protected readonly tools = {
    developer: ['Angular', 'TypeScript', 'REST APIs', 'i18n', 'Git', 'Azure DevOps', 'Google Analytics'],
    intern: ['Angular', 'TypeScript', 'HTML', 'CSS/SCSS', 'REST APIs', 'i18n', 'Git', 'Azure DevOps'],
  } as const;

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

        nativeElement.querySelectorAll('[data-experience-reveal]').forEach(element => observer.observe(element));
        destroy.onDestroy(() => observer.disconnect());
      },
    });
  }
}
