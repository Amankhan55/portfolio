import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-accomplishments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accomplishments.html',
})
export class AccomplishmentsComponent {
  protected readonly portfolioService = inject(PortfolioService);
}
