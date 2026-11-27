import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { profile } from '../content';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly profile = profile;
  readonly copyLabel = signal('Copy email');

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.email);
      this.copyLabel.set('Copied');
    } catch {
      this.copyLabel.set('Select the address above');
    }
    setTimeout(() => this.copyLabel.set('Copy email'), 1800);
  }
}
