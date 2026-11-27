import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ArtKind } from '../content';

/** Abstract illustration for a project tile. Uses the shared #g1 gradient defined in AppComponent. */
@Component({
  selector: 'app-art',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="art" aria-hidden="true">
      @switch (kind()) {
        @case ('card') {
          <svg viewBox="0 0 400 240" fill="none">
            <rect x="70" y="52" width="260" height="150" rx="18" fill="url(#g1)" opacity=".95" />
            <rect x="70" y="86" width="260" height="26" fill="#000" opacity=".28" />
            <rect x="94" y="134" width="64" height="12" rx="6" fill="#fff" opacity=".85" />
            <rect x="94" y="158" width="120" height="9" rx="4.5" fill="#fff" opacity=".5" />
            <circle cx="286" cy="160" r="16" fill="#fff" opacity=".9" />
            <circle cx="302" cy="160" r="16" fill="#fff" opacity=".45" />
            <path class="draw" d="M40 216 C120 216 110 30 200 30 S 300 216 366 190" stroke="url(#g1)" stroke-width="2" stroke-linecap="round" opacity=".7" />
          </svg>
        }
        @case ('ticket') {
          <svg viewBox="0 0 400 150" fill="none">
            <path d="M70 30h260a10 10 0 0 1 10 10v22a14 14 0 0 0 0 28v22a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10V90a14 14 0 0 0 0-28V40a10 10 0 0 1 10-10z" fill="url(#g1)" opacity=".9" />
            <path d="M250 38v76" stroke="#fff" stroke-width="2" stroke-dasharray="5 7" opacity=".7" />
            <rect x="92" y="56" width="110" height="11" rx="5.5" fill="#fff" opacity=".9" />
            <rect x="92" y="80" width="70" height="8" rx="4" fill="#fff" opacity=".55" />
            <path class="draw" d="M272 76l12 12 24-26" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        }
        @case ('grid') {
          <svg viewBox="0 0 400 150" fill="none">
            @for (cell of cells; track $index) {
              <rect class="tick" [style.transition-delay]="cell.delay" [attr.x]="cell.x" [attr.y]="cell.y" width="17" height="17" rx="5" fill="url(#g1)" [attr.opacity]="cell.opacity" />
            }
          </svg>
        }
        @case ('stack') {
          <svg viewBox="0 0 400 150" fill="none">
            <rect x="44" y="38" width="120" height="74" rx="12" fill="url(#g1)" opacity=".9" />
            <rect x="60" y="56" width="60" height="9" rx="4.5" fill="#fff" opacity=".9" />
            <rect x="60" y="74" width="88" height="7" rx="3.5" fill="#fff" opacity=".5" />
            <rect x="60" y="89" width="46" height="7" rx="3.5" fill="#fff" opacity=".5" />
            <rect x="236" y="38" width="120" height="74" rx="12" stroke="url(#g1)" stroke-width="2" />
            <circle cx="262" cy="62" r="5" fill="url(#g1)" />
            <circle cx="262" cy="88" r="5" fill="url(#g1)" />
            <rect x="278" y="58" width="58" height="8" rx="4" fill="currentColor" opacity=".35" />
            <rect x="278" y="84" width="42" height="8" rx="4" fill="currentColor" opacity=".35" />
            <path class="draw" d="M168 64h64M232 86h-64" stroke="url(#g1)" stroke-width="2.5" stroke-linecap="round" />
          </svg>
        }
      }
    </div>
  `,
})
export class ArtComponent {
  readonly kind = input.required<ArtKind>();

  readonly cells = Array.from({ length: 5 * 14 }, (_, i) => {
    const row = Math.floor(i / 14);
    const col = i % 14;
    return {
      x: 34 + col * 24.5,
      y: 16 + row * 25,
      opacity: (0.35 + ((row * 7 + col * 3) % 6) / 9).toFixed(2),
      delay: `${((row + col) * 0.035).toFixed(2)}s`,
    };
  });
}
