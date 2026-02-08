class Student {
    ecole = "Jules ferry";

    constructor(nom, prenom) {
        this.nom = nom;
        this.prenom = prenom;
    }

    setNotes(notes) {
        this.notes = notes;
    }

    get moyenne() {
        let sum = 0;
        for (let note of this.notes) {
            sum += note;
        }
        return sum / this.notes.length;
    }

    canPass() {
        return moyenne(this.notes) >= 10;
    }
}

const john = new Student("John", "Doe");
const jane = new Student("Jane", "Doe");
john.setNotes([10, 10, 9]);
jane.setNotes([15, 18, 19]);

console.log(john.canPass(), jane.canPass());

john.notes; // []
john.fullname; // "John Doe"
john.addNote(18);
john.moyenne; // 18
john.name = "Jane Doe";
john.firstname = "Jane";
