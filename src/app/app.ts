import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { BentoComponent } from './components/bento/bento';
import { ExperienceComponent } from './components/experience/experience';
import { AccomplishmentsComponent } from './components/accomplishments/accomplishments';
import { ProjectsComponent } from './components/projects/projects';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { TerminalComponent } from './components/terminal/terminal';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import { ToastService } from './services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    BentoComponent,
    ExperienceComponent,
    AccomplishmentsComponent,
    ProjectsComponent,
    TestimonialsComponent,
    TerminalComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  public readonly toastService = inject(ToastService);

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
  }
}
