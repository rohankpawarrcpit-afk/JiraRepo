import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appShadows]'
})
export class ShadowsDirective {
  constructor(elem: ElementRef, renderer: Renderer2) {
    renderer.setStyle(elem.nativeElement, 
     'box-shadow', '2px 2px 12px green');
    renderer.setStyle(elem.nativeElement, 
       'color', 'blue');
       let e=document.createElement("h1");
       let t=document.createTextNode("This is new");
       e.appendChild(t);
       renderer.appendChild(elem.nativeElement,e);
 }

}
