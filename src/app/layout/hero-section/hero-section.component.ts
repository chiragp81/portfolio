import { ChangeDetectionStrategy, Component } from '@angular/core';
import { hero, marquee, profile, stats } from '../../content';
import { CountUpDirective } from '../../shared/count-up.directive';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective, CountUpDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
  readonly profile = profile;
  readonly hero = hero;
  readonly stats = stats;
  /** Repeated once so the marquee can loop seamlessly. */
  readonly marquee = [...marquee, ...marquee];
}
