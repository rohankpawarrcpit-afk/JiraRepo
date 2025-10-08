import { Component } from '@angular/core';
import { Employee, EmpspringService } from '../empspring.service';

@Component({
  selector: 'app-emp-spring',
  templateUrl: './emp-spring.component.html',
  styleUrls: ['./emp-spring.component.css']
})
export class EmpSpringComponent {
    
  newEmp: Employee = {
    id: 0,
    name: '',
    department: ''
  };
  emp:any=[]
  constructor(private empSpring: EmpspringService  ){}
  ngOnInit() {
      this.loadEmployees();
  }

  loadEmployees()
  {
    this.empSpring.getAllEmployees().subscribe({
      next: (data) => {
        this.emp = data;
      },
      error: (error) => {
        console.error('Error', error);
      }
    });
  }

    addEmployee() {
      this.empSpring.addEmployee(this.newEmp).subscribe({
        next: (data) => {
          alert('Employee added!');
          this.loadEmployees();  // refresh list
          this.newEmp = { id: 0, name: '', department: '' };  // reset form
        },
        error: (error) => {
          console.error('Add error', error);
        }
      });
    
}
}
