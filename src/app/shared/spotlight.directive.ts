import { Directive, ElementRef, inject } from '@angular/core';

/** Exposes the pointer position as --mx / --my so CSS can draw a glow that follows the cursor. */
@Directive({
  selector: '[appSpotlight]',
  standalone: true,
  host: { '(pointermove)': 'move($event)' },
})
export class SpotlightDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  move(event: PointerEvent): void {
    const rect = this.el.getBoundingClientRect();
    this.el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    this.el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}
