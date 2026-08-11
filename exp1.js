"use strict";
class Book {
    title;
    author;
    price;
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
    display() {
        console.log("----- Book Details -----");
        console.log("Title:", this.title);
        console.log("Author:", this.author);
        console.log("Price:", this.price);
    }
}
let guide = new Book("Learning TypeScript", "John", 500);
guide.display();
