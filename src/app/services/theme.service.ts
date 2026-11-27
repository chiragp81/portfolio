import { Injectable, signal } from '@angular/core';

/**
 * Light/dark theme. Dark is the default; a visitor's choice is remembered.
 * The initial class is set by the inline script in index.html.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(document.documentElement.classList.contains('dark'));

  toggle(): void {
    const dark = !this.isDark();
    this.isDark.set(dark);
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked (private mode); the choice then lasts for this visit only.
    }
  }
}
