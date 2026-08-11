class Employee {
    public name: string;
    private salary: number;
    protected department: string;

    constructor(
        name: string,
        salary: number,
        department: string
    ) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }

    displayDetails(): void {
        console.log("----- Employee Details -----");
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
    }
}

class Manager extends Employee {

    displayDepartment(): void {
        console.log("Department:", this.department);
    }
}

let manager = new Manager(
    "Rahul",
    50000,
    "IT"
);

console.log("Public Name:", manager.name);

manager.displayDetails();
manager.displayDepartment();

