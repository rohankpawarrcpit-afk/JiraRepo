import { Component } from '@angular/core';

@Component({
  selector: 'app-pure-pipes',
  templateUrl: './pure-pipes.component.html',
  styleUrls: ['./pure-pipes.component.css']
})
export class PurePipesComponent {
  name:string="Rohan"
  rs:number=123
  public todayDate: Date;  
  public amount: number;  
  public message: string;  
  msg='hi from custom pipes'
  constructor() { 
   this.todayDate = new Date();  
    this.amount = 100;  
    this.message = "Angular 8.0 + is a Component Based Framework";  
}  
  ngOnInit(): void {  
    this.todayDate = new Date();  
    this.amount = 100;  
    this.message = "Angular 8.0 + is a Component Based Framework";  
  }  
}
