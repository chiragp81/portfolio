import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Fades the host in the first time it scrolls into view. Optional value is a CSS delay, e.g. appReveal=".1s". */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: { class: 'rv', '[style.--d]': 'delay() || null' },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly delay = input('', { alias: 'appReveal' });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.el.classList.add('in');
        this.observer?.disconnect();
      },
      { threshold: 0.18 },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
