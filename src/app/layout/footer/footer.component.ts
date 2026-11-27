import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly profile = profile;
  readonly year = new Date().getFullYear();
  readonly links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Medium', href: profile.medium },
  ];
}
