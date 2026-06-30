import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-accomplishments',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './accomplishments.html',
})
export class AccomplishmentsComponent {
  protected readonly portfolioService = inject(PortfolioService);
}
