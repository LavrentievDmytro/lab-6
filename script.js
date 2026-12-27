const hoursOutput = document.querySelector("#hours-result");
const queryOutput = document.querySelector("#query-result");
const topicsOutput = document.querySelector("#topics-result");

const topics = [
  { id: 1, title: "Структура сторінки", technology: "HTML", hours: 2, status: "Вивчено" },
  { id: 2, title: "Таблиці та форми", technology: "HTML", hours: 3, status: "Заплановано" },
  { id: 3, title: "Селектори", technology: "CSS", hours: 2, status: "Вивчено" },
  { id: 4, title: "Компонування", technology: "CSS", hours: 4, status: "Заплановано" },
  { id: 5, title: "Функції", technology: "JavaScript", hours: 3, status: "Вивчено" },
  { id: 6, title: "DOM і події", technology: "JavaScript", hours: 4, status: "Заплановано" }
];

function sumHours(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].hours;
  }
  return total;
}

function selectTopics(items, value, limit) {
  const query = value.trim().toLowerCase();
  if (query === "") {
    return [];
  }
  return items.filter(item => {
    return item.technology.toLowerCase() === query && item.hours <= limit;
  });
}

function formatTopics(items) {
  if (items.length === 0) {
    return "Збігів немає. Кількість: 0. Години: 0.";
  }
  const names = items.map(item => item.title);
  return "Кількість: " + items.length + ". Години: " + sumHours(items) + ". Теми: " + names.join("; ") + ".";
}

console.log("sumHours(topics):", sumHours(topics));
console.log("sumHours([]):", sumHours([]));
console.log("sumHours(topics) повторно:", sumHours(topics));

const totalHours = sumHours(topics);
const completedHours = sumHours(topics.filter(item => item.status === "Вивчено"));
const remainingHours = totalHours - completedHours;
let percent = 0;

if (totalHours > 0) {
  percent = completedHours / totalHours * 100;
}

const progressReport = "Усього тем: " + topics.length + ". Виконано: " + completedHours + " з " + totalHours + " год. Залишилося: " + remainingHours + " год. Частка: " + percent.toFixed(1) + "%.";

console.log(progressReport);
hoursOutput.textContent = progressReport;

const valueA = "  CSS  ";
const limitA = 4;
const selectedA = selectTopics(topics, valueA, limitA);
const reportA = "Сценарій А. " + formatTopics(selectedA);

console.log(reportA);
queryOutput.textContent = reportA;

const valueB = "  HTML  ";
const limitB = 2;
const selectedB = selectTopics(topics, valueB, limitB);
const reportB = "Сценарій Б. " + formatTopics(selectedB);

console.log(reportB);
topicsOutput.textContent = reportB;

const selectedAAgain = selectTopics(topics, valueA, limitA);
console.log("Тест порожній рядок:", formatTopics(selectTopics(topics, "    ", limitA)));
console.log("Тест xyz:", formatTopics(selectTopics(topics, "xyz", limitA)));
console.log("Тест неповного technology (CS):", formatTopics(selectTopics(topics, "  CS  ", limitA)));
console.log("Тест порожнього масиву:", formatTopics(selectTopics([], valueA, limitA)));
console.log("Тест межі 0:", formatTopics(selectTopics(topics, valueA, 0)));
console.log("Повторний сценарій А:", formatTopics(selectedAAgain));
console.log("Джерело topics:", topics.length, "тем,", sumHours(topics), "год.");
console.log("Прогрес після тестів: виконано", completedHours + "; залишилося", remainingHours + ";", percent.toFixed(1) + "%.");