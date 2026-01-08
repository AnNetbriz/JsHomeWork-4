/*
--1--
1) написати об*єкт студента який буде виводити ім*я, спеціальнісь, середній
бал і кількість пропущених занять
2) написати метод який буде виводити цю інформацію
3) написати три варіанти студентів
4) прикріпити знначення за допомогою call apply bind
*/
/*
const student1 = {
  name: "Anna",
  specialty: "Frontend",
  averageGrade: 90,
  missedClasses: 2,
};

const student2 = {
  name: "Ivan",
  specialty: "Backend",
  averageGrade: 85,
  missedClasses: 5,
};

const student3 = {
  name: "Iryna",
  specialty: "QA",
  averageGrade: 92,
  missedClasses: 1,
};
function showStudentInfo() {
  console.log(
    `Ім'я: ${this.name},
Спеціальність: ${this.specialty},
Середній бал: ${this.averageGrade},
Пропущені заняття: ${this.missedClasses}`
  );
    
}
showStudentInfo.call(student1);
showStudentInfo.apply(student2);
const showStudent3 = showStudentInfo.bind(student3);
showStudent3();
*/
/*
--2--
Написати дві кнопки і закріпити на них функції
при натисканні на кнопку html - має видати коротке визначення що це таке
при натисканні на кнопку css - має видати коротке визначення що це таке*/
/*
function showHTML() {
  alert("HTML — це мова розмітки для створення структури веб-сторінки.");
}

function showCSS() {
  alert("CSS — це мова стилів для оформлення веб-сторінки.");
}
document.getElementById("htmlBtn").addEventListener("click", showHTML);
document.getElementById("cssBtn").addEventListener("click", showCSS);
*/
/*
--3--
Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
функція має повертати назву товару і вартість
перевірити на варіантах:
1) banana 30, 4,5
2) cherry 58, 1,3
3) jrange 89. 3,4
*/
/*
function shop(productName) {
  return function (pricePerKg, amountKg) {
    const total = pricePerKg * amountKg;
    return `Товар: ${productName}, Вартість: ${total} грн`;
  };
}
const banana = shop("banana");
console.log(banana(30, 4.5));

const cherry = shop("cherry");
console.log(cherry(58, 1.3));

const orange = shop("orange");
console.log(orange(89, 3.4));
*/
