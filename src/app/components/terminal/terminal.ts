import { Component, ElementRef, ViewChild, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TerminalService } from '../../services/terminal.service';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terminal.html',
})
export class TerminalComponent {
  public readonly terminalService = inject(TerminalService);

  public readonly commandInput = signal<string>('');
  
  public readonly suggestions = signal<string[]>([
    'help',
    'about',
    'skills',
    'experience',
    'accomplishments',
    'contact',
    'resume',
    'clear'
  ]);

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef<HTMLDivElement>;

  constructor() {
    // Whenever lines update, scroll to the bottom of the terminal window
    effect(() => {
      // Access the signal to register the dependency
      const _ = this.terminalService.lines();
      
      // Delay slightly to allow DOM to render
      setTimeout(() => this.scrollToBottom(), 50);
    });
  }

  public onSubmit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    
    const cmd = this.commandInput().trim();
    if (!cmd) return;

    this.terminalService.executeCommand(cmd);
    this.commandInput.set('');
  }

  public runSuggestedCommand(cmd: string): void {
    this.terminalService.executeCommand(cmd);
  }

  private scrollToBottom(): void {
    if (this.scrollContainer) {
      const el = this.scrollContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    }
  }
}
