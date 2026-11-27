import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Counts the host's text from `countFrom` to the bound number when it scrolls into view. */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements OnInit, OnDestroy {
  readonly target = input.required<number>({ alias: 'appCountUp' });
  readonly countFrom = input(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.el.textContent = String(reduced ? this.target() : this.countFrom());
    if (reduced) return;

    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      this.run();
    });
    this.observer.observe(this.el);
  }

  private run(): void {
    const from = this.countFrom();
    const to = this.target();
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.el.textContent = String(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
