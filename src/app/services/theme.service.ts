import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  public readonly isDark = signal<boolean>(true);

  public toggle(): void {
    const html = document.documentElement;
    if (this.isDark()) {
      html.setAttribute('data-theme', 'light');
      this.isDark.set(false);
    } else {
      html.removeAttribute('data-theme');
      this.isDark.set(true);
    }
  }
}
