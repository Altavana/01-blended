interface Container<T> {
  items: T[];
  addItem: (item: T) => void;
  getItem: (index: number) => T;
}

function createContainer<T>(items: T[]): Container<T> {
  return {
    items: [...items],
    addItem(item) {
      this.items.push(item);
    },
    getItem(index) {
      return this.items[index];
    },
  };
}

interface User {
  id: string;
  name: string;
}

const numberContainer = createContainer<number>([1, 2, 3, 4, 5]);
const stringContainer = createContainer<string>(["test", "Bob", "Pavlos"]);
const objectContainer = createContainer<User>([{ id: "1", name: "Pavlos" }]);

function getLastElement<T>(items: T[]): T {
  return items[items.length - 1];
}

getLastElement<number>(numberContainer.items);
getLastElement<string>(stringContainer.items);
getLastElement<User>(objectContainer.items);
// Завдання:

// 1. Створіть інтерфейс Container, що містить:

// масив items однакового типу для зберігання елементів.
// метод addItem, який додає елемент до контейнера.
// метод getItem, який повертає елемент за індексом.
// 2. Створіть два контейнери:

// numberContainer, який містить числа та використовує відповідну типізацію.
// stringContainer, який містить рядки та також використовує відповідну типізацію.
// 3. Використовуйте методи addItem, getItem для перевірки роботи контейнера.

// 4. Створіть функцію getLastElement, яка приймає масив елементів контейнера Container і повертає останній елемент масиву.

// 5. Переконайтесь, що функція getLastElement працює коректно для різних типів контейнерів (масиви чисел, масиви рядків).

// Примітка:

// Контейнер має підтримувати тільки один тип елементів.
