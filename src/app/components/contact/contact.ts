import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ToastService } from '../../services/toast.service';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './contact.html',
})
export class ContactComponent {
  protected readonly portfolioService = inject(PortfolioService);
  private readonly toastService = inject(ToastService);

  public readonly formName = signal<string>('');
  public readonly formEmail = signal<string>('');
  public readonly formMessage = signal<string>('');
  public readonly isSubmitting = signal<boolean>(false);
  public readonly isSuccess = signal<boolean>(false);


  public copyEmail(): void {
    const email = this.portfolioService.personalInfo().email;
    navigator.clipboard.writeText(email).then(() => {
      this.toastService.show(`Email copied: ${email}`);
    });
  }

  public submitForm(): void {
    if (!this.formName() || !this.formEmail() || !this.formMessage()) return;

    this.isSubmitting.set(true);

    const toEmail = this.portfolioService.personalInfo().email;
    const subject = encodeURIComponent(`Portfolio Contact from ${this.formName()}`);
    const body = encodeURIComponent(
      `Name: ${this.formName()}\nEmail: ${this.formEmail()}\n\nMessage:\n${this.formMessage()}`
    );

    // Open the user's native email client pre-filled with form data
    window.open(`mailto:${toEmail}?subject=${subject}&body=${body}`, '_self');

    // Brief delay so the mailto: has time to fire before we update UI
    setTimeout(() => {
      this.isSuccess.set(true);
      this.formName.set('');
      this.formEmail.set('');
      this.formMessage.set('');
      this.isSubmitting.set(false);
      this.toastService.show('Email client opened — message ready to send!');
    }, 400);
  }
}
