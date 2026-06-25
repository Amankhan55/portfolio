import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-bento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bento.html',
})
export class BentoComponent {
  protected readonly portfolioService = inject(PortfolioService);

  // Helper to get a skill category by name
  public getCategory(name: string) {
    return this.portfolioService.skillCategories().find(c => c.name === name);
  }
}
