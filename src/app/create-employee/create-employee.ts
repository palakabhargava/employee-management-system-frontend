import { Component,OnInit } from '@angular/core';
import { Employee } from '../employee';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../services/employee.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-create-employee',
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css',
})
export class CreateEmployee implements OnInit {
  employee: Employee = new Employee();
  constructor(private employeeService : EmployeeService,private router: Router){}
  ngOnInit(): void {
    
  }
  saveEmployee(){
    this.employeeService.createEmployee(this.employee).subscribe(data =>{
      console.log(data);
      this.goToEmployeeList();
    },
  error => console.log(error));
  }
  goToEmployeeList(){
      this.router.navigate(['/employees']);
  }
   onSubmit(){
     console.log(this.employee);
     this.saveEmployee();
   }
}
