export function sendDoneStatus(callback: (str: string) => void) {
  callback("done");
}
sendDoneStatus((text) => {
  console.log(text);
  return;
});
// Є функція sendDoneStatus:

// function sendDoneStatus(callback) {
//   callback("done");
// }

// Завдання:

// Типізуйте параметр callback, щоб це була функція, яка приймає рядок і повертав void.
