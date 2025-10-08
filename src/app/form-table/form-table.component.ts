import { Component } from '@angular/core';

@Component({
  selector: 'app-form-table',
  templateUrl: './form-table.component.html',
  styleUrls: ['./form-table.component.css']
})
export class FormTableComponent {
  name: string = '';
  empId: string = '';
  salary: number | null = null;
  designation: string = '';
  confirmed: boolean = false;
  submitted: boolean = false;

  submitForm() {
    this.confirmed = false;
    this.submitted = true;
  }

  confirmData() {
    this.confirmed = true;
    alert(`Name is ${this.name}, Id is: ${this.empId}, Salary: ${this.salary}, Designation: ${this.designation}`);
  }
}
