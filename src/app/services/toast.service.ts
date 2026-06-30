import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  public readonly message = signal<string>('');
  public readonly isVisible = signal<boolean>(false);

  private timer: ReturnType<typeof setTimeout> | null = null;

  public show(msg: string, duration = 3000): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.message.set(msg);
    this.isVisible.set(true);
    this.timer = setTimeout(() => {
      this.isVisible.set(false);
    }, duration);
  }
}
