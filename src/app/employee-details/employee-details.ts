import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../employee';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails implements OnInit {

  id!: number;
  employee= signal<Employee>(new Employee());

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.params['id']);

    console.log('Employee ID:', this.id);

    this.employeeService.getEmployeeById(this.id).subscribe({
      next: (data) => {
        console.log('Employee:', data);
        this.employee.set (data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}