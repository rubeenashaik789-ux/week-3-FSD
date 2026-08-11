"use strict";
class College {
    collegeName;
    static university = "JNTUH";
    constructor(collegeName) {
        this.collegeName = collegeName;
    }
    display() {
        console.log("----- College Details -----");
        console.log("College:", this.collegeName);
        console.log("University:", College.university);
    }
}
let college1 = new College("BVRIT");
college1.display();
console.log("Static University:", College.university);
