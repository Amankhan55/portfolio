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
      { text: '\nWelcome! You have successfully connected to Amanulla\'s digital portal.', type: 'header', delay: 1500 },
      { text: 'Type "help" to explore available interactive commands.', type: 'output', delay: 1750 },
      { text: '', type: 'output', delay: 1750 }
    ];

    bootSequence.forEach(step => {
      setTimeout(() => {
        this.lines.update(prev => [...prev, { text: step.text, type: step.type }]);
      }, step.delay);
    });
  }

  public executeCommand(input: string): void {
    const trimmedInput = input.trim().toLowerCase();
    
    // Add command itself to history
    this.lines.update(prev => [...prev, { text: `amanulla-khan-portfolio$ ${input}`, type: 'input' }]);

    if (!trimmedInput) {
      return;
    }

    switch (trimmedInput) {
      case 'help':
        this.lines.update(prev => [
          ...prev,
          { text: 'Available commands:', type: 'success' },
          { text: '  about            - Summary of Amanulla\'s professional profile', type: 'output' },
          { text: '  skills           - Categorized list of technical capabilities', type: 'output' },
          { text: '  experience       - Full career history and key roles', type: 'output' },
          { text: '  accomplishments  - Key project achievements and metrics', type: 'output' },
          { text: '  contact          - Direct contact links (Email, Phone, LinkedIn, GitHub)', type: 'output' },
          { text: '  resume           - Downloads Amanulla\'s resume PDF', type: 'output' },
          { text: '  clear            - Clear the terminal console', type: 'output' },
          { text: '', type: 'output' }
        ]);
        break;

      case 'about':
        const info = this.portfolioService.personalInfo();
        this.lines.update(prev => [
          ...prev,
          { text: `Profile: ${info.name}`, type: 'success' },
          { text: `Title:   ${info.title}`, type: 'output' },
          { text: `Summary: ${info.summary}`, type: 'output' },
          { text: '', type: 'output' }
        ]);
        break;

      case 'skills':
        const categories = this.portfolioService.skillCategories();
        const skillLines: TerminalLine[] = [{ text: 'Technical Skill Grid:', type: 'success' }];
        
        categories.forEach(cat => {
          skillLines.push({ text: `\n[${cat.name}]`, type: 'success' });
          cat.skills.forEach(skill => {
            skillLines.push({ text: `  ▸ ${skill}`, type: 'output' });
          });
        });
        
        skillLines.push({ text: '', type: 'output' });
        this.lines.update(prev => [...prev, ...skillLines]);
        break;

      case 'experience':
        const jobs = this.portfolioService.experiences();
        const expLines: TerminalLine[] = [{ text: 'Professional Experience Timeline:', type: 'success' }];
        
        jobs.forEach(job => {
          expLines.push({ text: `\n${job.role} @ ${job.company}`, type: 'success' });
          expLines.push({ text: `  Period:   ${job.period} | Location: ${job.location}`, type: 'output' });
          expLines.push({ text: `  Tech:     ${job.technologies.join(', ')}`, type: 'output' });
          job.highlights.forEach(hl => {
            expLines.push({ text: `    • ${hl}`, type: 'output' });
          });
        });
        
        expLines.push({ text: '', type: 'output' });
        this.lines.update(prev => [...prev, ...expLines]);
        break;

      case 'accomplishments':
        const accs = this.portfolioService.accomplishments();
        const accLines: TerminalLine[] = [{ text: 'Key Career Accomplishments:', type: 'success' }];
        
        accs.forEach(acc => {
          const metricText = acc.metric ? ` (${acc.metric} impact)` : '';
          accLines.push({ text: `\n🏆 ${acc.title}${metricText} [${acc.tag}]`, type: 'success' });
          accLines.push({ text: `   ${acc.description}`, type: 'output' });
        });
        
        accLines.push({ text: '', type: 'output' });
        this.lines.update(prev => [...prev, ...accLines]);
        break;

      case 'contact':
        const contactInfo = this.portfolioService.personalInfo();
        this.lines.update(prev => [
          ...prev,
          { text: 'Get in Touch:', type: 'success' },
          { text: `  Email:    ${contactInfo.email}`, type: 'output' },
          { text: `  Phone:    ${contactInfo.phone}`, type: 'output' },
          { text: `  GitHub:   ${contactInfo.github}`, type: 'output' },
          { text: `  LinkedIn: ${contactInfo.linkedin}`, type: 'output' },
          { text: `  Location: ${contactInfo.location}`, type: 'output' },
          { text: '', type: 'output' }
        ]);
        break;

      case 'resume':
      case 'download':
        this.lines.update(prev => [
          ...prev,
          { text: 'Resume Download:', type: 'success' },
          { text: '  File:    Amanulla_Khan_Resume.pdf', type: 'output' },
          { text: '  Status:  Triggering file download...', type: 'output' },
          { text: '  Note:    If the download does not start, please use the button in the header or hero section.', type: 'output' },
          { text: '', type: 'output' }
        ]);
        
        // Programmatically trigger native file download
        if (typeof window !== 'undefined') {
          const link = document.createElement('a');
          link.href = '/resume.pdf';
          link.download = 'Amanulla_Khan_Resume.pdf';
          link.click();
        }
        break;

      case 'clear':
        this.lines.set([]);
        break;

      default:
        this.lines.update(prev => [
          ...prev,
          { text: `Command not found: "${input}". Type "help" for a list of available commands.`, type: 'error' },
          { text: '', type: 'output' }
        ]);
        break;
    }
  }
}
