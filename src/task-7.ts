interface User {
  name: string;
  age: number;
}
const users: User[] = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
];

const newUser: User = { name: "Mark", age: 1 };

users.push(newUser);

// Створіть інтерфейс User, який описує структуру об’єкта з іменем і віком.
// Типізуйте змінну users.
// Додайте ще одного користувача до масиву, дотримуючись структури.
// Переконайтеся, що TypeScript не дозволяє додати об’єкт без обов’язкових полів (name, age).
