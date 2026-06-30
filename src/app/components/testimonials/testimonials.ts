import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './testimonials.html',
})
export class TestimonialsComponent {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly activeIndex = signal<number>(0);

  private autoTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startAutoPlay();
  }

  public goTo(index: number): void {
    this.activeIndex.set(index);
    this.resetAutoPlay();
  }

  public prev(): void {
    const total = this.portfolioService.testimonials().length;
    this.activeIndex.update((i) => (i - 1 + total) % total);
    this.resetAutoPlay();
  }

  public next(): void {
    const total = this.portfolioService.testimonials().length;
    this.activeIndex.update((i) => (i + 1) % total);
    this.resetAutoPlay();
  }

  private startAutoPlay(): void {
    this.autoTimer = setInterval(() => {
      const total = this.portfolioService.testimonials().length;
      this.activeIndex.update((i) => (i + 1) % total);
    }, 5000);
  }

  private resetAutoPlay(): void {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
    }
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
    }
  }
}
