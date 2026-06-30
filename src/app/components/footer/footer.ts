import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
})
export class FooterComponent {
  protected readonly portfolioService = inject(PortfolioService);
  private readonly toastService = inject(ToastService);

  public readonly currentYear = new Date().getFullYear();

  public copyEmail(): void {
    const email = this.portfolioService.personalInfo().email;
    navigator.clipboard.writeText(email).then(() => {
      this.toastService.show(`Email copied: ${email}`);
    });
  }
}
