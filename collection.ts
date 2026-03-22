//Map example:
const myMap = new Map<string, number>();
myMap.set("one", 1);
myMap.set("two", 2);
console.log(myMap.get("one"));

//dictionary example:
const person: { name: string; age: number } = {
  name: "Viet",
  age: 28
};

console.log(person.name);
console.log(person.age);

//array example:
let arr1: number[] = [1, 2, 3];
const arr111 = arr1.map(x => x * 2);
arr1.push(4);
const arr2: Array<string> = ["a", "b", "c"];
arr2.push("d");
console.log(arr1);
console.log(arr2);
arr2.pop();
console.log('after pop: ' + arr2);
// enum example:
enum Status {
  Pending = "PENDING",
  Approved = "APPROVED",
  Rejected = "REJECTED"
}
const currentStatus = Status.Pending;
console.log(currentStatus); // "PENDING"

// new, modern way to define a string enum:
const Status2 = {
  Pending: "PENDING",
  Approved: "APPROVED",
  Rejected: "REJECTED"
} as const;

type Status2 = typeof Status2[keyof typeof Status2 ];
const currentStatus2: Status2 = Status2.Pending;
console.log(currentStatus2); // "PENDING"