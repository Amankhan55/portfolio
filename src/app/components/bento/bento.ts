import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-bento',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './bento.html',
})
export class BentoComponent {
  protected readonly portfolioService = inject(PortfolioService);

  // Computed signals replace template method calls (perf fix)
  public readonly frontendCat = computed(() =>
    this.portfolioService.skillCategories().find((c) => c.name === 'Frontend Development')
  );

  public readonly leadershipCat = computed(() =>
    this.portfolioService.skillCategories().find((c) => c.name === 'Leadership & Methodology')
  );

  public readonly aiCat = computed(() =>
    this.portfolioService.skillCategories().find((c) => c.name === 'AI & Developer Productivity')
  );

  public readonly backendCat = computed(() =>
    this.portfolioService.skillCategories().find((c) => c.name === 'Backend & Cloud Integration')
  );

  public readonly testingCat = computed(() =>
    this.portfolioService.skillCategories().find((c) => c.name === 'Testing & Tools')
  );

  // Radar chart computations
  public readonly radarPoints = computed(() => {
    const skills = this.portfolioService.skillRadar();
    return this.computePolygon(skills.map((s) => s.value));
  });

  public readonly radarLabels = computed(() => {
    const skills = this.portfolioService.skillRadar();
    return skills.map((s, i) => ({
      label: s.label,
      value: s.value,
      pos: this.computeLabelPos(i, skills.length),
    }));
  });

  public getGridPolygon(pct: number): string {
    return this.computePolygon(Array(5).fill(pct * 100));
  }

  private computePolygon(values: number[]): string {
    const cx = 100, cy = 100, maxR = 72;
    return values
      .map((v, i) => {
        const angle = (i * 2 * Math.PI) / values.length - Math.PI / 2;
        const r = (v / 100) * maxR;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
      })
      .join(' ');
  }

  private computeLabelPos(index: number, total: number): { x: number; y: number } {
    const cx = 100, cy = 100, labelR = 92;
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    return {
      x: cx + labelR * Math.cos(angle),
      y: cy + labelR * Math.sin(angle),
    };
  }
}
