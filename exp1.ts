class Book {
    title: string;
    author: string;
    price: number;

    constructor(title: string, author: string, price: number) {
        this.title = title;
        this.author = author;
        this.price = price;
    }

    display(): void {
        console.log("----- Book Details -----");
        console.log("Title:", this.title);
        console.log("Author:", this.author);
        console.log("Price:", this.price);
    }
}

let guide = new Book(
    "Learning TypeScript",
    "John",
    500
);

guide.display();