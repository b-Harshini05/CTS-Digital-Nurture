import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  UpperCasePipe,
  LowerCasePipe,
  TitleCasePipe,
  DecimalPipe,
  PercentPipe
} from '@angular/common';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    CurrencyPipe,
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DecimalPipe,
    PercentPipe
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  name = '';
  department = '';
  location = '';
  salary = 0;

  imageUrl = "https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif";

  isEmployee = true;

  designation = "Developer";

  employees = [
    "John",
    "David",
    "Alex",
    "Robert",
    "Syed"
  ];

  today = new Date();
  bonus = 0.15;
  marks = 92.56789;

  registerEmployee() {
    alert(
`Employee Registered

Name : ${this.name}

Department : ${this.department}

Location : ${this.location}

Salary : ${this.salary}`
    );
  }

}