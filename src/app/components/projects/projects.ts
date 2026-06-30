import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Project } from '../../services/portfolio.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './projects.html',
})
export class ProjectsComponent {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly activeFilter = signal<string>('All');

  public readonly categories = computed(() => {
    const cats = [...new Set(this.portfolioService.projects().map((p) => p.category))];
    return ['All', ...cats];
  });

  public readonly filteredProjects = computed<Project[]>(() => {
    const f = this.activeFilter();
    const projects = this.portfolioService.projects();
    return f === 'All' ? projects : projects.filter((p) => p.category === f);
  });

  public setFilter(cat: string): void {
    this.activeFilter.set(cat);
  }
}
