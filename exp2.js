"use strict";
class Employee {
    name;
    salary;
    department;
    constructor(name, salary, department) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    displayDetails() {
        console.log("----- Employee Details -----");
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
    }
}
class Manager extends Employee {
    displayDepartment() {
        console.log("Department:", this.department);
    }
}
let manager = new Manager("Rahul", 50000, "IT");
console.log("Public Name:", manager.name);
manager.displayDetails();
manager.displayDepartment();
