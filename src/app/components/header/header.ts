import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
})
export class HeaderComponent {
  public readonly navItems = signal([
    { label: 'Profile', href: '#profile' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#work' },
    { label: 'Terminal', href: '#terminal' },
  ]);

  public activeItem = signal<string>('Profile');

  public setActive(item: string): void {
    this.activeItem.set(item);
  }
}
