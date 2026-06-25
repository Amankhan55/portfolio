import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { BentoComponent } from './components/bento/bento';
import { ExperienceComponent } from './components/experience/experience';
import { AccomplishmentsComponent } from './components/accomplishments/accomplishments';
import { TerminalComponent } from './components/terminal/terminal';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    BentoComponent,
    ExperienceComponent,
    AccomplishmentsComponent,
    TerminalComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('portfolio');
}
