class Student {
    constructor(name, firstname, age) {
        this.name = name;
        this.firstname = firstname;
        this.age = age;
    }

    presentation() {
        console.log(`Bonjour je suis ${this.name} ${this.firstname} et j'ai ${this.age} ans.`)
    }
}

const damien = new Student("Ancelin","Damien", 30);
const thibaut = new Student("Frontori","Thibaut", 30);

damien.presentation();
thibaut.presentation();