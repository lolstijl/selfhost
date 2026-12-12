import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { attachTilt3D, Tilt3DOptions } from './tilt-3d';

@Directive({
  selector: '[appTilt3D]',
  standalone: true,
})
export class Tilt3DDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private cleanup?: () => void;

  // Accepts either empty attribute (`appTilt3D`) or options object (`[appTilt3D]="{ maxTilt: 20 }"`)
  readonly options = input<Tilt3DOptions | ''>('', { alias: 'appTilt3D' });

  ngOnInit(): void {
    const opts = this.options();
    this.cleanup = attachTilt3D(
      this.el.nativeElement,
      typeof opts === 'object' ? opts : {}
    );
  }

  ngOnDestroy(): void {
    this.cleanup?.();
  }
}