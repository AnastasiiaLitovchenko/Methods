var text = "Wonderful Joyful Happiness Time Task Apple Amazing";

// Регулярка: ищем слова 6 или больше символов без A и a
var regex = /\b[^Aa\s]{6,}\b/g;

var matches = text.match(regex);  // Ищем все совпадения

console.log(matches); // Выводим результат