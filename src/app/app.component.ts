import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ng1app';
  data1:number=10;
  data2:number=1121;
  data3:number=343;
     constructor() {    
        console.log(`new - data is ${this.data2}`);    
    }          
    ngOnChanges() {    
        console.log(`ngOnChanges - data is ${this.data3}`);    
    }      
    ngOnInit() {    
        console.log(`ngOnInit  - data is ${this.data1}`);    
    }   

    public val: string = "This is alert popup message from app.component to @input metadata of message component";   

  //   GetChildData(data:string){  
  //     console.log(data);  
  //     alert(data);
  //  }  
  //  myInputMessage:string="My Input Message";
  data: string = "";
  GetChildData(data: string) {
      console.log(data);
      // alert(data);
      this.data = data;
  }
  fn() {
      alert(this.data);
  }


  myInputMessage: string = "My Input Message";
     

  // task 4
  loginName: string = '';
 
  handleLogin(name: string) {
    this.loginName = name;
  }

  //pipes
  name:string="Rohan"
  rs:number=123

}
