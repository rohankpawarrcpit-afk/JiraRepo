import { Component } from '@angular/core';

@Component({
  selector: 'app-practice',
  templateUrl: './practice.component.html',
  styleUrls: ['./practice.component.css']
})
export class PracticeComponent {
     emp:any={
      name:'',
      email:'',
      age:''
    };
    isSubmitted=false;
    isConfirm=false;

    submit(){
      this.isSubmitted=true;
    }
    confirm()
    {
      this.isConfirm=true;
      alert(`Name : ${this.emp.name} : Age : ${this.emp.age} Email : ${this.emp.email}`)
    }
}
