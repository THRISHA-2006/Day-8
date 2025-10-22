class Validator {
    static validateEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }
}

class User {
    #name;
    #email;

    constructor(name, email) {
        this.#name = name;
        this.#email = email;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        this.#name = value;
    }

    get email() {
        return this.#email;
    }

    set email(value) {
        if (Validator.validateEmail(value)) {
            this.#email = value;
        } else {
            throw new Error("Invalid email format");
        }
    }

    logActivity(activity) {
        console.log(`${this.#name} - ${activity}`);
    }

    static createGuestUser() {
        return new User("Guest", "guest@example.com");
    }
}

const user1 = new User("Alice", "alice@example.com");
user1.logActivity("Logged in");

const user2 = User.createGuestUser();
user2.logActivity("Visited homepage");

console.log(Validator.validateEmail("wrongemail@"));
