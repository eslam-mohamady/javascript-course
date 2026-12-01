// lesson-07/app.js — الـ Arrays

// ===== مراجعة الأساسيات =====
let fruits = ["تفاح", "موز", "مانجو"];
console.log(fruits[1]);                  // موز
console.log(fruits.length);              // 3
console.log(fruits[fruits.length - 1]);  // مانجو
// آخر عنصر دايمًا مكانه length - 1 مهما كبرت القائمة

// ===== تغيير عنصر موجود =====
fruits[0] = "برتقال";
console.log(fruits);   // ["برتقال", "موز", "مانجو"]
// التفاحة راحت وحل البرتقال مكانها
// ممكن أنواع مختلفة في array واحدة، بس عمليًا بنخليها نوع واحد

// ===== الإضافة من الآخر: push و pop =====
fruits.push("فراولة");
console.log(fruits);   // 4 عناصر
let last = fruits.pop();
console.log(last);     // فراولة
console.log(fruits);   // رجعت 3
// زي طبق الأكل: تحط فوق وتمسح من فوق

// ===== الإضافة من الأول: unshift و shift =====
fruits.unshift("كيوي");
console.log(fruits);   // كيوي في الأول
let first = fruits.shift();
console.log(first);    // كيوي
// الاتنين بيغيروا أماكن كل العناصر — أبطأ لو القائمة ضخمة

// ===== الدوران على عنصر: indexOf و includes =====
console.log(fruits.indexOf("موز"));   // رقم مكانه
console.log(fruits.indexOf("عنب"));   // -1 مش موجود
console.log(fruits.includes("موز"));  // true
console.log(fruits.includes("عنب"));  // false
// includes هي اللي هتستخدمها دايمًا

// ===== القص من غير تدمير: slice =====
let some = fruits.slice(0, 2);
console.log(some);     // أول عنصرين بس
console.log(fruits);   // الأصل زي ما هو ماتمسّش
// slice بترجع نسخة ومتغيرش الأصل
// رقم واحد بس؟ هتقص من عنده لحد الآخر

// ===== الجراحة الحقيقية: splice =====
fruits.splice(1, 1);        // من مكان 1 امسح عنصر واحد
console.log(fruits);        // الموز راح
fruits.splice(1, 0, "عنب"); // من مكان 1 امسح 0 وحط عنب
console.log(fruits);        // إضافة في النص من غير مسح
// الفرق اللي يتحفر: slice نسخة جديدة، splice جراحة في الأصل

// ===== اللزق والقلب: concat و join و reverse =====
let veggies = ["طماطم", "خيار"];
let all = fruits.concat(veggies);
console.log(fruits.join(" - "));  // كل فاكهة وبينهم شرطة
fruits.reverse();
console.log(fruits);
// انتبه: reverse بتغير الأصل زي splice

// ===== اللف على القائمة =====
for (let fruit of fruits) {
  console.log(fruit);
}
fruits.forEach(fruit => console.log(fruit));
// forEach بتاخد دالة وتشغلها على كل عنصر
// أول مرة دالة بتتبعت argument لدالة تانية — أساس React

// ===== array جوه array =====
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(matrix[1][2]);   // 6
// القائمة رقم 1، العنصر رقم 2 فيها
// الأهم: arrays جواها objects = شكل كل داتا من API
