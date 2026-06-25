import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
})
export class HeroComponent implements OnInit, OnDestroy {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly typedText = signal<string>('');
  
  private readonly roles = [
    'Frontend Architect',
    'UI & Tech Lead',
    'Angular Specialist',
    'AI Productivity Advocate'
  ];
  
  private currentRoleIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private typingTimer: any;

  public ngOnInit(): void {
    this.tickTyping();
  }

  public ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
  }

  private tickTyping(): void {
    const currentRole = this.roles[this.currentRoleIndex];
    
    if (this.isDeleting) {
      this.currentCharIndex--;
    } else {
      this.currentCharIndex++;
    }

    this.typedText.set(currentRole.substring(0, this.currentCharIndex));

    let delay = 100; // Normal typing speed
    
    if (this.isDeleting) {
      delay /= 2; // Deleting speed is twice as fast
    }

    if (!this.isDeleting && this.currentCharIndex === currentRole.length) {
      delay = 2000; // Pause at full word
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      delay = 500; // Pause before starting next word
    }

    this.typingTimer = setTimeout(() => this.tickTyping(), delay);
  }
}
