function checkProbabilityTheory(count) {
    let evenCount = 0; // сюда будем складывать парные числа
  let oddCount = 0;  // сюда будем складывать непарные числа
  for (let i = 0; i < count; i++) { 
    let num = Math.floor(Math.random() * (1000 - 100 + 1)) + 100; // Math.random() - выбирает случайное число между 0 и 1
    // формула - (max - min + 1)) + min
    // включить верхнюю границу (1000). Без +1 мы бы получили числа только до 999
    // Math.floor всегда округляет вниз.
  
     if (num % 2 === 0) { // остаток от деления
      evenCount++;
      } else {
        oddCount++;
      }
    }

 let evenPercent = ((evenCount / count) * 100).toFixed(2); // .toFixed(2) Это округляет число до 2 знаков после запятой.
 let oddPercent = ((oddCount / count) * 100).toFixed(2);

 console.log("Кількість згенерованих чисел:", count);
  console.log("Парних чисел:", evenCount);
  console.log("Непарних чисел:", oddCount);
  console.log("Відсоток парних до непарних:", evenPercent + "% / " + oddPercent + "%");

}
function checkProbabilityTheory(count) {
    let evenCount = 0; // сюда будем складывать парные числа
  let oddCount = 0;  // сюда будем складывать непарные числа
  for (let i = 0; i < count; i++) { 
    let num = Math.floor(Math.random() * (1000 - 100 + 1)) + 100; // Math.random() - выбирает случайное число между 0 и 1
    // формула - (max - min + 1)) + min
    // включить верхнюю границу (1000). Без +1 мы бы получили числа только до 999
    // Math.floor всегда округляет вниз.
  
     if (num % 2 === 0) { // остаток от деления
      evenCount++;
      } else {
        oddCount++;
      }
    }

 let evenPercent = ((evenCount / count) * 100).toFixed(2); // .toFixed(2) Это округляет число до 2 знаков после запятой.
 let oddPercent = ((oddCount / count) * 100).toFixed(2);

 console.log("Кількість згенерованих чисел:", count);
  console.log("Парних чисел:", evenCount);
  console.log("Непарних чисел:", oddCount);
  console.log("Відсоток парних до непарних:", evenPercent + "% / " + oddPercent + "%");



}


function checkProbabilityTheory(count) {
    let evenCount = 0; // сюда будем складывать парные числа
  let oddCount = 0;  // сюда будем складывать непарные числа
  for (let i = 0; i < count; i++) { 
    let num = Math.floor(Math.random() * (1000 - 100 + 1)) + 100; // Math.random() - выбирает случайное число между 0 и 1
    // формула - (max - min + 1)) + min
    // включить верхнюю границу (1000). Без +1 мы бы получили числа только до 999
    // Math.floor всегда округляет вниз.
  
     if (num % 2 === 0) { // остаток от деления
      evenCount++;
      } else {
        oddCount++;
      }
    }

 let evenPercent = ((evenCount / count) * 100).toFixed(2); // .toFixed(2) Это округляет число до 2 знаков после запятой.
 let oddPercent = ((oddCount / count) * 100).toFixed(2);

 console.log("Кількість згенерованих чисел:", count);
  console.log("Парних чисел:", evenCount);
  console.log("Непарних чисел:", oddCount);
  console.log("Відсоток парних до непарних:", evenPercent + "% / " + oddPercent + "%");

   
}

//
checkProbabilityTheory(70);
