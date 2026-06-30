import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Job } from '../../services/portfolio.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './experience.html',
})
export class ExperienceComponent {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly selectedJobId = signal<string>('cognizant');

  /** Computed signal replaces the template method call */
  public readonly selectedJob = computed<Job | undefined>(() =>
    this.portfolioService.experiences().find((job) => job.id === this.selectedJobId())
  );

  public selectJob(id: string): void {
    this.selectedJobId.set(id);
  }
}
