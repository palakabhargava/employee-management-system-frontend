import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../employee';
import { EmployeeService } from '../services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  employees = signal<Employee[]>([]);

  constructor(private employeeService: EmployeeService,private router : Router) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  private getEmployees(): void {
    this.employeeService.getEmployeesList().subscribe({
      next: (employees) => {
        console.log('employees received:', employees);
        this.employees.set(employees);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  employeeDetails(id: number){
    this.router.navigate(['employee-details',id]);
  }
  updateEmployee(id: number){
    this.router.navigate(['update-employee',id]);
  }
  deleteEmployee(id: number){
    this.employeeService.deleteEmployee(id).subscribe(data =>{
      console.log(data);
      this.getEmployees();
    })
  console.log('Deleting employee:', id);
}
}