var services = {             // начальний обьект с услугами
    "стрижка": "60 грн",
    "гоління": "80 грн",
    "миття голови": "100 грн"
};

services["Розбити скло"] = "200 грн"; // новая услуга. [] — это способ обратиться к конкретному ключу объекта.Внутри скобок пишу ключ, к которому хочу обратиться.



//  теперь нужно создать метод. МЕтод - функция, которая принадлежит какому-то объекту.
 
services.price = function() {
  var total = 0; // заводим переменную для суммы

  for (var key in this) {        // идёт по ключам объекта. 
    if (typeof this[key] === "string") {  // проверяю, что значение - строка
      var num = parseInt(this[key], 10); // превращаем "60 грн" в 60
      total += num;                        
    }
  }

  return total + " грн";  // возвращаем сумму
}
console.log(services.price());
services.minPrice = function() {
  var min;
  for (var key in this) {
    if (typeof this[key] === "string") {
      var num = parseInt(this[key],10);
      if (min === undefined || num < min) {  // тут есть вопрос 
        min = num;
      }
    }
  }
  return min + " грн";
};

  services.maxPrice = function() {
  var max;
  for (var key in this) {
    if (typeof this[key] === "string") {
      var num = parseInt(this[key],10);
      if (max === undefined || num > max) {
        max = num;
      }
    }
  }
  return max + " грн";
};
console.log("Общая сумма:", services.price());
console.log("Минимальная цена:", services.minPrice());
console.log("Максимальная цена:", services.maxPrice());
