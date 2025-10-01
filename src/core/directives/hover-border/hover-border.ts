import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[HoverBorder]'
})
export class HoverBorder {

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) { }


  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.elementRef.nativeElement, 'border', '2px solid blue');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.removeStyle(this.elementRef.nativeElement, 'border');
  }

}
