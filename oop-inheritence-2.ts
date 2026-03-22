class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  speak(): string {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  bark(): string {
    return `${this.name} barks`;
  }
}

class Bird extends Animal {
  fly(): string {
    return `${this.name} flies`;
  }
}
const dog = new Dog("Buddy");

console.log(dog.speak()); // Buddy makes a sound
console.log(dog.bark());  // Buddy barks
const bird = new Bird("Tweety");
console.log(bird.speak()); // Tweety makes a sound
console.log(bird.fly());   // Tweety flies