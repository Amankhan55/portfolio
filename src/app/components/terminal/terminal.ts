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
    'projects',
    'accomplishments',
    'contact',
    'whoami',
    'date',
    'resume',
    'socials',
    'clear',
  ]);

  /** Command history navigation index (-1 = no active history position) */
  private historyIndex = -1;

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef<HTMLDivElement>;

  constructor() {
    // Auto-scroll whenever lines update
    effect(() => {
      const _ = this.terminalService.lines();
      setTimeout(() => this.scrollToBottom(), 50);
    });
  }

  public onSubmit(event?: Event): void {
    if (event) event.preventDefault();
    const cmd = this.commandInput().trim();
    if (!cmd) return;
    this.historyIndex = -1;
    this.terminalService.executeCommand(cmd);
    this.commandInput.set('');
  }

  public runSuggestedCommand(cmd: string): void {
    this.terminalService.executeCommand(cmd);
  }

  /** Handle ↑, ↓ (history navigation) and Tab (autocomplete) */
  public onKeyDown(event: KeyboardEvent): void {
    const history = this.terminalService.history;

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      if (this.historyIndex < history.length - 1) {
        this.historyIndex++;
      }
      this.commandInput.set(history[history.length - 1 - this.historyIndex]);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.commandInput.set(history[history.length - 1 - this.historyIndex]);
      } else {
        this.historyIndex = -1;
        this.commandInput.set('');
      }
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const current = this.commandInput().trim().toLowerCase();
      if (!current) return;
      const match = this.terminalService.availableCommands.find((cmd) =>
        cmd.startsWith(current)
      );
      if (match) {
        this.commandInput.set(match);
      }
    }
  }

  private scrollToBottom(): void {
    if (this.scrollContainer) {
      const el = this.scrollContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    }
  }
}
