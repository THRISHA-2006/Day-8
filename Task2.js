function Person(name, age) {
    this.name = name;
    this.age = age;
}
Person.prototype.greet = function() {
    return `Hello, my name is ${this.name}`;
};
let person1 = new Person("Alice", 25);
console.log(person1.greet());

function Employee(name, age, role) {
    Person.call(this, name, age);
    this.role = role;
}
Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;
Employee.prototype.work = function() {
    return `${this.name} works as ${this.role}`;
};
let emp1 = new Employee("Bob", 30, "Developer");
console.log(emp1.greet());
console.log(emp1.work());