import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly portfolioService = inject(PortfolioService);
  private readonly toastService = inject(ToastService);

  public readonly typedText = signal<string>('');

  private readonly roles = [
    'Frontend Architect',
    'UI & Tech Lead',
    'Angular Specialist',
    'AI Productivity Advocate',
  ];

  private currentRoleIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private typingTimer: ReturnType<typeof setTimeout> | null = null;
  private animationId: number | null = null;

  @ViewChild('particleCanvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

  public ngOnInit(): void {
    this.tickTyping();
  }

  public ngAfterViewInit(): void {
    if (this.canvasRef?.nativeElement) {
      this.initParticles(this.canvasRef.nativeElement);
    }
  }

  public ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }
  }

  public copyEmail(): void {
    const email = this.portfolioService.personalInfo().email;
    navigator.clipboard.writeText(email).then(() => {
      this.toastService.show(`✓ Email copied: ${email}`);
    });
  }

  private tickTyping(): void {
    const currentRole = this.roles[this.currentRoleIndex];

    if (this.isDeleting) {
      this.currentCharIndex--;
    } else {
      this.currentCharIndex++;
    }

    this.typedText.set(currentRole.substring(0, this.currentCharIndex));

    let delay = 100;

    if (this.isDeleting) {
      delay /= 2;
    }

    if (!this.isDeleting && this.currentCharIndex === currentRole.length) {
      delay = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      delay = 500;
    }

    this.typingTimer = setTimeout(() => this.tickTyping(), delay);
  }

  private initParticles(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 55;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 1.2 + 0.4,
      opacity: Math.random() * 0.35 + 0.1,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.opacity})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.06 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      this.animationId = requestAnimationFrame(animate);
    };

    animate();
  }
}
