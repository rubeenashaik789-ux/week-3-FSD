class College {
    readonly collegeName: string;

    static university: string = "JNTUH";

    constructor(collegeName: string) {
        this.collegeName = collegeName;
    }

    display(): void {
        console.log("----- College Details -----");
        console.log("College:", this.collegeName);
        console.log("University:", College.university);
    }
}

let college1 = new College("BVRIT");

college1.display();

console.log("Static University:", College.university);

