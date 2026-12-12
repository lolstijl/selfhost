import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { attachBouncePress, BouncePressOptions } from './bounce-press';

@Directive({
  selector: '[appBouncePress]',
  standalone: true,
})
export class BouncePressDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  readonly options = input<BouncePressOptions | ''>('', { alias: 'appBouncePress' });

  ngOnInit(): void {
    const opts = this.options();
    this.cleanup = attachBouncePress(
      this.el.nativeElement,
      typeof opts === 'object' ? opts : {}
    );
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}