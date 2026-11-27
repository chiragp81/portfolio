import { ChangeDetectionStrategy, Component } from '@angular/core';
import { projects } from '../content';
import { ArtComponent } from '../shared/art.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SpotlightDirective } from '../shared/spotlight.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ArtComponent, RevealDirective, SpotlightDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly featured = projects[0];
  readonly others = projects.slice(1);
}
