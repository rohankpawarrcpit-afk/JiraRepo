import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { Product, ProductService } from '../product.service';
import { Employee ,EmployeeExService} from '../employee-ex.service';

@Component({
  selector: 'app-service-handle',
  templateUrl: './service-handle.component.html',
  styleUrls: ['./service-handle.component.css']
})
export class ServiceHandleComponent {
  public model: any = {};
  public source: Array<any>;
  constructor(public service: EmployeeService,private productService: ProductService,private empservice:EmployeeExService) {
      this.source = this.service.returnEmpData();
  }
  // ngOnInit(): void { }
  // public submit(): void {
  //     if (this.validate()) {
  //         this.service.addEmpData(this.model);
  //         this.reset();
  //     }
  // }
  public reset(): void { this.model = {}; }
  public validate(): boolean {
      let status: boolean = true;
      if (typeof (this.model.name) === "undefined") {
          alert('Name is Blank'); status = false; return status;
      }
      else if (typeof (this.model.city) === "undefined") {
          alert('City is Blank');
          status = false; return status;
      }
      return status;
  }
  products: Product[] = [];
  employee:Employee[]=[];
  loginStatus:string='';

  emp: Employee | undefined;
  username: string = '';
  password: string = '';

  verify(username:string,password:string) {
    this.empservice.getEmployeeByUsername(username).subscribe({
      next: (data) =>(this.emp = data),
      error: (err) => console.log(err)
    })  
  }
  flagLogout:boolean=false;
  logout(): void {
    this.emp = undefined;
    this.employee = [];
    this.flagLogout = true;
  }
  
  loadEmpTable() {
    if (this.emp) {
      this.empservice.getEmployee().subscribe({
        next: (data) => {
          this.employee = data;
        },
        error: (err) => console.error(err)
      });
    }
  }
  

  resetTable()
  {
     this.employee=[]
  }
  
  ngOnInit() {
    // this.productService.getProducts().subscribe({
    //   next: (data) => (this.products = data),
    //   error: (err) => console.error(err)
    // });
    //  this.empservice.getEmployee().subscribe({
    //    next: (data) => (this.employee = data),
    //    error: (err) => console.error(err)
    //  });
  }
}
