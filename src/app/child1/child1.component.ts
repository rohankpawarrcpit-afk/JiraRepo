import { Component } from '@angular/core';

@Component({
  selector: 'app-child1',
  templateUrl: './child1.component.html',
  styleUrls: ['./child1.component.css']
})
export class Child1Component {

  public value1: number = 10;  
  public array1: Array<number> = [10, 22, 14];  
  public dt1: Date = new Date();  
  public status: boolean = true;  
  public returnString(): string {  
      return "String return from function";  
  }  

  num:number=34;
  btnText:String="Submit Here"
  dataEnter:String="enter the name"
  lastName:String="Rohan"

  showAlert()
  {
    alert("Hi i am click")
  }
  showAlert1()
  {
    alert("Mouse down")
  }
}
