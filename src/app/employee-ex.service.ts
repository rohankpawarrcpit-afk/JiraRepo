import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable } from 'rxjs';


export interface Employee {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}
@Injectable({
  providedIn: 'root'
})

export class EmployeeExService {

   constructor(private http: HttpClient) {}
  
   getEmployeeByUsername(username: string): Observable<Employee> {
    return this.http.get<Employee[]>(this.apiUrl).pipe(
      map((employees) => {
        const employee = employees.find((emp) => emp.username === username);
        if (!employee) {
          throw new Error('Employee not found');
        }
        return employee;
      })
    );
  }
  
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
    getEmployee(): Observable<Employee[]> {
      return this.http.get<Employee[]>(this.apiUrl).pipe(
        map((data) => data), // transform if needed
      );
    }

    authenticate(username: string, email: string): Observable<boolean> {
      return this.getEmployee().pipe(
        map((employees) => {
          return employees.some(
            (emp) => emp.username === username && emp.email === email
          );
        }),
      );
    }
  
}
