import { DOCUMENT } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { languages } from '../../core/urls';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:pointerdown)': 'closeMenuOutside($event.target)',
    '(focusout)': 'closeMenuOutside($event.relatedTarget)',
  },
})
export class Header {
  protected readonly site = inject(SiteService);
  protected readonly navigation = ['about', 'experience', 'education', 'projects', 'skills', 'contact'] as const;
  protected readonly languages = languages;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly dark = signal(false);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly menu = viewChild<ElementRef<HTMLButtonElement>>('menu');
  private readonly navigationMenu = viewChild<ElementRef<HTMLElement>>('navigationMenu');

  constructor() {
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd || event instanceof NavigationSkipped) {
        const focused = this.document.activeElement;
        const keyboardFocusInMenu = this.open() && focused?.matches('.site-nav a:focus-visible');
        this.open.set(false);
        if (keyboardFocusInMenu) this.document.getElementById('content')?.focus({ preventScroll: true });
      }
    });
    afterNextRender(() => {
      this.dark.set(this.document.documentElement.dataset['theme'] === 'dark');
      const view = this.document.defaultView;
      if (!view) return;
      const updateScrolled = () => this.scrolled.set(view.scrollY > 32);
      updateScrolled();
      view.addEventListener('scroll', updateScrolled, { passive: true });
      this.destroyRef.onDestroy(() => view.removeEventListener('scroll', updateScrolled));
    });
  }

  protected toggleMenu(): void {
    if (this.open()) {
      this.closeMenu();
      return;
    }
    this.open.set(true);
    afterNextRender(() => {
      if (this.open()) this.navigationMenu()?.nativeElement.querySelector('a')?.focus({ preventScroll: true });
    }, { injector: this.injector });
  }

  protected closeMenuOutside(target: EventTarget | null): void {
    if (this.open() && (!(target instanceof Node) || !this.host.nativeElement.contains(target))) {
      this.open.set(false);
    }
  }

  protected closeMenu(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.menu()?.nativeElement.focus();
  }

  protected toggleTheme(): void {
    const root = this.document.documentElement;
    const theme = root.dataset['theme'] === 'light' ? 'dark' : 'light';
    root.dataset['theme'] = theme;
    this.dark.set(theme === 'dark');
    try {
      this.document.defaultView?.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The current tab keeps the selected theme.
    }
  }
}
