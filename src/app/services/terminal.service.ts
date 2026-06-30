import { Injectable, inject, signal } from '@angular/core';
import { PortfolioService } from './portfolio.service';

export interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'header';
}

@Injectable({
  providedIn: 'root',
})
export class TerminalService {
  private readonly portfolioService = inject(PortfolioService);

  public readonly lines = signal<TerminalLine[]>([]);

  /** Command history for ↑/↓ navigation (managed by TerminalComponent) */
  public readonly history: string[] = [];

  /** All available commands for tab-autocomplete */
  public readonly availableCommands: string[] = [
    'help',
    'about',
    'skills',
    'experience',
    'accomplishments',
    'projects',
    'contact',
    'resume',
    'socials',
    'whoami',
    'date',
    'clear',
  ];

  constructor() {
    this.runBootSequence();
  }

  private runBootSequence(): void {
    const bootSequence: { text: string; type: TerminalLine['type']; delay: number }[] = [
      { text: '► BOOTING AMANULLA-KHAN-OS v2.0.0...', type: 'header', delay: 0 },
      { text: 'Loading core system modules...', type: 'output', delay: 250 },
      { text: '▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100% Core systems loaded.', type: 'success', delay: 600 },
      { text: 'Securing websocket pipeline... Connected.', type: 'output', delay: 900 },
      { text: 'Initializing portfolio interface... Done.', type: 'success', delay: 1200 },
      { text: "\nWelcome! You have successfully connected to Amanulla's digital portal.", type: 'header', delay: 1500 },
      { text: 'Type "help" to explore available interactive commands.', type: 'output', delay: 1750 },
      { text: '', type: 'output', delay: 1750 },
    ];

    bootSequence.forEach((step) => {
      setTimeout(() => {
        this.lines.update((prev) => [...prev, { text: step.text, type: step.type }]);
      }, step.delay);
    });
  }

  public executeCommand(input: string): void {
    const trimmedInput = input.trim().toLowerCase();

    // Add command to history (dedup consecutive)
    if (input.trim() && this.history[this.history.length - 1] !== input.trim()) {
      this.history.push(input.trim());
    }

    // Echo command
    this.lines.update((prev) => [
      ...prev,
      { text: `amanulla-khan-portfolio$ ${input}`, type: 'input' },
    ]);

    if (!trimmedInput) return;

    switch (trimmedInput) {
      case 'help': {
        this.lines.update((prev) => [
          ...prev,
          { text: 'Available commands:', type: 'success' },
          { text: '  about            - Summary of Amanulla\'s professional profile', type: 'output' },
          { text: '  skills           - Categorized list of technical capabilities', type: 'output' },
          { text: '  experience       - Full career history and key roles', type: 'output' },
          { text: '  accomplishments  - Key project achievements and metrics', type: 'output' },
          { text: '  projects         - Showcase of featured engineering projects', type: 'output' },
          { text: '  contact          - Direct contact links (Email, Phone, LinkedIn, GitHub)', type: 'output' },
          { text: '  resume           - Downloads Amanulla\'s resume PDF', type: 'output' },
          { text: '  socials          - Opens LinkedIn & GitHub in new tabs', type: 'output' },
          { text: '  whoami           - Display identity card', type: 'output' },
          { text: '  date             - Show current date and time', type: 'output' },
          { text: '  clear            - Clear the terminal console', type: 'output' },
          { text: '', type: 'output' },
        ]);
        break;
      }

      case 'about': {
        const info = this.portfolioService.personalInfo();
        this.lines.update((prev) => [
          ...prev,
          { text: `Profile: ${info.name}`, type: 'success' },
          { text: `Title:   ${info.title}`, type: 'output' },
          { text: `Summary: ${info.summary}`, type: 'output' },
          { text: '', type: 'output' },
        ]);
        break;
      }

      case 'skills': {
        const categories = this.portfolioService.skillCategories();
        const skillLines: TerminalLine[] = [{ text: 'Technical Skill Grid:', type: 'success' }];
        categories.forEach((cat) => {
          skillLines.push({ text: `\n[${cat.name}]`, type: 'success' });
          cat.skills.forEach((skill) => {
            skillLines.push({ text: `  ▸ ${skill}`, type: 'output' });
          });
        });
        skillLines.push({ text: '', type: 'output' });
        this.lines.update((prev) => [...prev, ...skillLines]);
        break;
      }

      case 'experience': {
        const jobs = this.portfolioService.experiences();
        const expLines: TerminalLine[] = [{ text: 'Professional Experience Timeline:', type: 'success' }];
        jobs.forEach((job) => {
          expLines.push({ text: `\n${job.role} @ ${job.company}`, type: 'success' });
          expLines.push({ text: `  Period:   ${job.period} | Location: ${job.location}`, type: 'output' });
          expLines.push({ text: `  Tech:     ${job.technologies.join(', ')}`, type: 'output' });
          job.highlights.forEach((hl) => {
            expLines.push({ text: `    • ${hl}`, type: 'output' });
          });
        });
        expLines.push({ text: '', type: 'output' });
        this.lines.update((prev) => [...prev, ...expLines]);
        break;
      }

      case 'accomplishments': {
        const accs = this.portfolioService.accomplishments();
        const accLines: TerminalLine[] = [{ text: 'Key Career Accomplishments:', type: 'success' }];
        accs.forEach((acc) => {
          const metricText = acc.metric ? ` (${acc.metric} impact)` : '';
          accLines.push({ text: `\n🏆 ${acc.title}${metricText} [${acc.tag}]`, type: 'success' });
          accLines.push({ text: `   ${acc.description}`, type: 'output' });
        });
        accLines.push({ text: '', type: 'output' });
        this.lines.update((prev) => [...prev, ...accLines]);
        break;
      }

      case 'projects': {
        const projects = this.portfolioService.projects();
        const projLines: TerminalLine[] = [{ text: 'Featured Engineering Projects:', type: 'success' }];
        projects.forEach((p) => {
          projLines.push({ text: `\n▶ ${p.title} [${p.category}] — ${p.company} (${p.period})`, type: 'success' });
          projLines.push({ text: `  ${p.description}`, type: 'output' });
          projLines.push({ text: `  Stack: ${p.techStack.join(', ')}`, type: 'output' });
          if (p.liveUrl) {
            projLines.push({ text: `  Live:   ${p.liveUrl}`, type: 'output' });
          }
          if (p.githubUrl) {
            projLines.push({ text: `  GitHub: ${p.githubUrl}`, type: 'output' });
          }
        });
        projLines.push({ text: '', type: 'output' });
        this.lines.update((prev) => [...prev, ...projLines]);
        break;
      }

      case 'contact': {
        const contactInfo = this.portfolioService.personalInfo();
        this.lines.update((prev) => [
          ...prev,
          { text: 'Get in Touch:', type: 'success' },
          { text: `  Email:    ${contactInfo.email}`, type: 'output' },
          { text: `  Phone:    ${contactInfo.phone}`, type: 'output' },
          { text: `  GitHub:   ${contactInfo.github}`, type: 'output' },
          { text: `  LinkedIn: ${contactInfo.linkedin}`, type: 'output' },
          { text: `  Location: ${contactInfo.location}`, type: 'output' },
          { text: '', type: 'output' },
        ]);
        break;
      }

      case 'resume':
      case 'download': {
        this.lines.update((prev) => [
          ...prev,
          { text: 'Resume Download:', type: 'success' },
          { text: '  File:    Amanulla_Khan_Resume.pdf', type: 'output' },
          { text: '  Status:  Triggering file download...', type: 'output' },
          { text: '  Note:    If the download does not start, use the button in the header or hero section.', type: 'output' },
          { text: '', type: 'output' },
        ]);
        if (typeof window !== 'undefined') {
          const link = document.createElement('a');
          link.href = '/resume.pdf';
          link.download = 'Amanulla_Khan_Resume.pdf';
          link.click();
        }
        break;
      }

      case 'socials': {
        const info = this.portfolioService.personalInfo();
        this.lines.update((prev) => [
          ...prev,
          { text: 'Opening social profiles...', type: 'success' },
          { text: `  GitHub:   ${info.github}`, type: 'output' },
          { text: `  LinkedIn: ${info.linkedin}`, type: 'output' },
          { text: '', type: 'output' },
        ]);
        if (typeof window !== 'undefined') {
          setTimeout(() => window.open(info.github, '_blank'), 100);
          setTimeout(() => window.open(info.linkedin, '_blank'), 300);
        }
        break;
      }

      case 'whoami': {
        this.lines.update((prev) => [
          ...prev,
          { text: '   ___  __  ___    ___  _  _   __   __  __    ____   _  _   __   ', type: 'header' },
          { text: '  / _ \\|  |/ _ \\  / _ \\| || | / /_ /  |/  \\  |_  /  | || | /  |  ', type: 'header' },
          { text: ' | |_| | | | |_| | | | | __ |/ /  | . | () |  / /   | __ |/ . |  ', type: 'header' },
          { text: '  \\___/|__|\\___/  |_| |_|_||_/_/   |_|\\|\\__/  /___|  |_||_/_/|_|  ', type: 'header' },
          { text: '', type: 'output' },
          { text: '  Role     : UI Lead & Frontend Architect', type: 'success' },
          { text: '  Stack    : Angular 22 · TypeScript · RxJS · TailwindCSS', type: 'output' },
          { text: '  Location : Kolkata, India', type: 'output' },
          { text: '  XP       : 9+ years building enterprise-grade UIs', type: 'output' },
          { text: '  Superpower: Turning complex specs into pixel-perfect, performant UIs', type: 'output' },
          { text: '', type: 'output' },
        ]);
        break;
      }

      case 'date': {
        const now = new Date();
        this.lines.update((prev) => [
          ...prev,
          { text: `System Time: ${now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`, type: 'success' },
          { text: `Local Clock: ${now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`, type: 'output' },
          { text: `Timezone:    ${Intl.DateTimeFormat().resolvedOptions().timeZone}`, type: 'output' },
          { text: '', type: 'output' },
        ]);
        break;
      }

      case 'clear': {
        this.lines.set([]);
        break;
      }

      default: {
        this.lines.update((prev) => [
          ...prev,
          { text: `Command not found: "${input}". Type "help" for a list of available commands.`, type: 'error' },
          { text: '', type: 'output' },
        ]);
        break;
      }
    }
  }
}
