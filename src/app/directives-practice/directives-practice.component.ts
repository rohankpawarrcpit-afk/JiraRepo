import { Component } from '@angular/core';

@Component({
  selector: 'app-directives-practice',
  templateUrl: './directives-practice.component.html',
  styleUrls: ['./directives-practice.component.css']
})
export class DirectivesPracticeComponent {
  showColor: boolean = false; 
  clr:string = "green"; 
  constructor() { }  
  public changeColor(): void {  
      this.showColor = !this.showColor;
      this.clr=(this.clr=="green"?"orange":"green"); 
  }  
  alignment: string = 'center';

  setAlignment(position: string) {
    this.alignment = position;
  }
  
  showtext:boolean=false;
  caption:string='show text'
  clickChange()
  {
    this.showtext=!this.showtext;
    if(this.showtext)
    {
      this.caption='Hide text';
    }
    else{
      this.caption='show text'
    }
  }
  productList:Array<string>=[
    'Java','Angular','Scala','Ruby','Big Data'
  ]

  showSecretKey:boolean=false;
  secretKey=['mkdf@3432','$jfi748','2432jn*']
  showKey()
  {
    this.showSecretKey=!this.showSecretKey
  }
   phones: string[] = ['iPhone', 'Samsung', 'Pixel', 'Other'];

   selectedPhone: string = this.phones[0]; // default
 
   changePhone(phone: string) {
     this.selectedPhone = phone;
   }
}
