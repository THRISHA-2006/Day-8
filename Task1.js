class Student {
    #name;
    #marks;
    constructor(name, marks) {
        this.#name = name;
        this.#marks = marks;
    }
    get name() {
        return this.#name;
    }
    set name(value) {
        if (value.length > 0) this.#name = value;
    }
    get marks() {
        return this.#marks;
    }
    set marks(value) {
        if (value >= 0 && value <= 100) this.#marks = value;
    }
    static gradeCategory(marks) {
        if (marks >= 90) return "A";
        else if (marks >= 75) return "B";
        else return "C";
    }
}
let s1 = new Student("John", 85);
console.log(s1.name);
console.log(Student.gradeCategory(s1.marks));