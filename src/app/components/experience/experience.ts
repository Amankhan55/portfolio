import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Job } from '../../services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
})
export class ExperienceComponent {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly selectedJobId = signal<string>('cognizant');

  public selectJob(id: string): void {
    this.selectedJobId.set(id);
  }

  public getSelectedJob(): Job | undefined {
    return this.portfolioService.experiences().find(job => job.id === this.selectedJobId());
  }
}
