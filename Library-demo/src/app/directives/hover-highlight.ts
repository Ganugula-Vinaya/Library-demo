import {Directive,ElementRef,HostListener,Input,Renderer2} from '@angular/core';

export interface HoverConfig {
  backgroundColor?: string;
  scaleFactor?: number;
}

@Directive({
  selector: '[appHoverHighlight]'
})
export class HoverHighlight {

  @Input('appHoverHighlight') config: HoverConfig = {};

  // defaults
  private defaultBg = '#f7f7f7';
  private defaultScale = 1.02;
  private transition = 'transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease';

  constructor(private el: ElementRef, private renderer: Renderer2) {
    // ensure initial transition style
    this.renderer.setStyle(this.el.nativeElement, 'transition', this.transition);
    this.renderer.setStyle(this.el.nativeElement, 'transformOrigin', 'center center');
  }

  @HostListener('mouseenter')
  onEnter() {
    const bg = this.config.backgroundColor ?? this.defaultBg;
    const scale = this.config.scaleFactor ?? this.defaultScale;

    this.renderer.setStyle(this.el.nativeElement, 'background-color', bg);
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 8px 20px rgba(0,0,0,0.12)');
    this.renderer.setStyle(this.el.nativeElement, 'transform', `scale(${scale})`);
  }

  @HostListener('mouseleave')
  onLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'background-color');
    this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    this.renderer.removeStyle(this.el.nativeElement, 'transform');
  }

}
