const users: string[] = ["Mark", "Jacob", "Alice"];

// function toUserObjects(users: string[]) {
//   const newArr: { id: number; name: string }[] = [];
//   users.forEach(function (user, index) {
//     newArr.push({ id: index + 1, name: user });
//   });
//   return newArr;
// }

function toUserObjects2(users: string[]) {
  return users.map((user, index) => ({
    id: index + 1,
    name: user,
  }));
}
toUserObjects2(users);

// У вас є масив імен користувачів:

// const users = ["alice", "bob", "charlie"];

// Завдання:

// 1. Створіть типізовану функцію toUserObjects, яка приймає масив рядків (імен користувачів).

// 2. Усередині функції переберіть масив імен та для кожного імені створи об’єкт з такими властивостями:

// id — порядковий номер (починаючи з 1),
// name — саме ім’я користувача (рядок з масиву).
// 3. Функція повинна повертати масив отриманих об’єктів.

// 4. Переконайтеся, що результат функції має правильну типізацію, а TypeScript не видає помилок.

// Приклад виклику:
// toUserObjects(users);
// // Повертає: [{ id: 1, name: "alice" }, { id: 2, name: "bob" }, { id: 3, name: "charlie" }]
