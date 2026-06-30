import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  public readonly themeService = inject(ThemeService);

  public readonly navItems = signal([
    { label: 'Profile', href: '#profile' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'Contact', href: '#contact' },
  ]);

  public readonly activeItem = signal<string>('Profile');
  public readonly isMobileMenuOpen = signal<boolean>(false);

  private sectionObserver: IntersectionObserver | null = null;

  public ngOnInit(): void {
    if (typeof window !== 'undefined') {
      // Defer until sections are rendered by other components
      setTimeout(() => this.initScrollSpy(), 600);
    }
  }

  public ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }

  public setActive(item: string): void {
    this.activeItem.set(item);
  }

  public toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((v) => !v);
  }

  public closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  private initScrollSpy(): void {
    const sections = document.querySelectorAll('section[id]');

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const match = this.navItems().find((item) => item.href === `#${id}`);
            if (match) {
              this.activeItem.set(match.label);
            }
          }
        });
      },
      { threshold: 0.35, rootMargin: '-80px 0px -80px 0px' }
    );

    sections.forEach((section) => this.sectionObserver!.observe(section));
  }
}
