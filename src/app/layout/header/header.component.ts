import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../content';
import { ThemeService } from '../../services/theme.service';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly theme = inject(ThemeService);
  readonly profile = profile;
}
