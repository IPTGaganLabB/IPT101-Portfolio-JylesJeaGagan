export const book = {
    title: "It Ends with Us",
    author: "Colleen Hoover",
    year: 2024,
    getBookLabel() {
        return `Book Borrowed: ${this.title} by ${this.author} (${this.year})`;
    }
};

export const student = {
    name: "Jyles Jea Gagan",
    id: "2026-6774",
    program: "BSIT",
    yearLevel: "2nd Year",

    getStudentInfo() {
        return `Student who borrowed the book: ${this.name} (${this.id}) from ${this.program}, ${this.yearLevel}`;
    }
};