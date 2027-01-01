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
  protected readonly openMenu = signal<'navigation' | 'language' | null>(null);
  protected readonly mobile = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly indicator = signal({ x: 0, scale: 1, visible: false });
  protected readonly dark = signal(false);
  protected scheduleIndicator: () => void = () => undefined;
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly menu = viewChild<ElementRef<HTMLButtonElement>>('menu');
  private readonly navigationMenu = viewChild<ElementRef<HTMLElement>>('navigationMenu');
  private readonly languagePicker = viewChild<ElementRef<HTMLElement>>('languagePicker');
  private readonly languageButton = viewChild<ElementRef<HTMLButtonElement>>('languageButton');

  constructor() {
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd || event instanceof NavigationSkipped) {
        const focused = this.document.activeElement;
        const keyboardFocusInMenu = this.openMenu() === 'navigation' && focused?.matches('.site-nav a:focus-visible');
        const focusInLanguagePicker = this.openMenu() === 'language' && this.languagePicker()?.nativeElement.contains(focused);
        this.openMenu.set(null);
        if (keyboardFocusInMenu) this.document.getElementById('content')?.focus({ preventScroll: true });
        if (focusInLanguagePicker) this.languageButton()?.nativeElement.focus({ preventScroll: true });
      }
    });
    afterNextRender(() => {
      const root = this.document.documentElement;
      this.dark.set(root.dataset['theme'] === 'dark');
      const view = this.document.defaultView;
      const nav = this.navigationMenu()?.nativeElement;
      if (!view?.requestAnimationFrame || !nav) return;

      // Match the breakpoint that switches the navigation to a disclosure.
      const compact = view.matchMedia?.('(width <= 62rem)');
      const updateMenu = () => {
        this.mobile.set(compact?.matches ?? false);
        if (!this.mobile() && this.openMenu() === 'navigation') this.openMenu.set(null);
        this.scheduleIndicator();
      };
      updateMenu();
      compact?.addEventListener('change', updateMenu);

      let scrollFrame = 0;
      const scheduleScroll = () => {
        if (scrollFrame) return;
        scrollFrame = view.requestAnimationFrame(() => {
          scrollFrame = 0;
          const page = this.document.scrollingElement ?? root;
          const distance = page.scrollHeight - page.clientHeight;
          this.scrolled.set(page.scrollTop > 24);
          this.progress.set(distance > 0 ? Math.min(1, Math.max(0, page.scrollTop / distance)) : 0);
        });
      };

      let indicatorFrame = 0;
      this.scheduleIndicator = () => {
        if (indicatorFrame) return;
        indicatorFrame = view.requestAnimationFrame(() => {
          indicatorFrame = 0;
          const active = nav.querySelector<HTMLElement>('a.active');
          if (active && !this.mobile()) {
            const width = active.offsetWidth;
            this.indicator.set({ x: active.offsetLeft + width / 2, scale: width / 72, visible: true });
          } else {
            this.indicator.update(current => current.visible ? { ...current, visible: false } : current);
          }
        });
      };

      const updateLayout = () => {
        scheduleScroll();
        this.scheduleIndicator();
      };
      const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateLayout);
      observer?.observe(this.document.body);
      observer?.observe(nav);
      nav.querySelectorAll('a').forEach(link => observer?.observe(link));
      view.addEventListener('scroll', scheduleScroll, { passive: true });
      view.addEventListener('resize', updateLayout);
      updateLayout();

      this.destroyRef.onDestroy(() => {
        observer?.disconnect();
        compact?.removeEventListener('change', updateMenu);
        view.removeEventListener('scroll', scheduleScroll);
        view.removeEventListener('resize', updateLayout);
        view.cancelAnimationFrame(scrollFrame);
        view.cancelAnimationFrame(indicatorFrame);
      });
    });
  }

  protected toggleMenu(): void {
    if (this.openMenu() === 'navigation') {
      this.closeMenu();
      return;
    }
    this.openMenu.set('navigation');
    afterNextRender(() => {
      if (this.openMenu() === 'navigation') this.navigationMenu()?.nativeElement.querySelector('a')?.focus({ preventScroll: true });
    }, { injector: this.injector });
  }

  protected toggleLanguages(): void {
    this.openMenu.set(this.openMenu() === 'language' ? null : 'language');
  }

  protected closeMenuOutside(target: EventTarget | null): void {
    const open = this.openMenu();
    if (!open) return;
    const container = open === 'language' ? this.languagePicker()?.nativeElement : this.host.nativeElement;
    if (!(target instanceof Node) || !container?.contains(target)) {
      this.openMenu.set(null);
    }
  }

  protected closeMenu(): void {
    const open = this.openMenu();
    if (!open) return;
    this.openMenu.set(null);
    (open === 'language' ? this.languageButton() : this.menu())?.nativeElement.focus({ preventScroll: true });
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
