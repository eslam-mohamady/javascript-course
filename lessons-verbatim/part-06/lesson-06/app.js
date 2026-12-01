// lesson-06/app.js — الدوال

// ===== أول دالة =====
function greet() {
  console.log("أهلًا بيك في الموقع");
}
// احفظ وشغل: مفيش حاجة حصلت!
// الوصفة لوحدها مبتطبخش — لازم تناديها:
greet();
greet();
greet();
// الجملة اتطبعت 3 مرات — كود بيتعاد استخدامه

// ===== المدخلات: parameters =====
function greet2(name) {
  console.log(`أهلًا يا ${name}`);
}
greet2("Eslam");
greet2("Sara");
// الاسم اللي في التعريف: parameter
// القيمة اللي بتبعتها وقت النداء: argument

// ===== أكتر من مدخل =====
function introduce(name, age, city) {
  console.log(`أنا ${name}، عندي ${age} سنة، من ${city}`);
}
introduce("Eslam", 25, "Cairo");
// الترتيب هو اللي بيربط: أول argument لأول parameter
// introduce("Eslam", 25) — الـ city هتطلع undefined

// ===== return: المخرجات =====
function add(a, b) {
  return a + b;
}
let result = add(5, 3);
console.log(result);              // 8
console.log(add(10, 20) + add(1, 2)); // 33
// console.log بتكتب على الشاشة وخلاص
// return بتسلمك القيمة في إيدك تكمل بيها

// ===== return بتقفل الدالة =====
function demo() {
  return 5;
  console.log("مش هيظهر أبدًا");
}
// أي كود بعد return جوه الدالة مش بينفذ
// دالة خلصت من غير return = بترجع undefined
// شفت undefined جاي من دالة؟ اسأل: أنا كاتب return ولا لأ؟

// ===== القيم الافتراضية: default parameters =====
function greet3(name = "ضيف") {
  console.log(`أهلًا يا ${name}`);
}
greet3();           // أهلًا يا ضيف
greet3("Eslam");   // أهلًا يا Eslam
// شكل نظيف للدوال اللي ليها إعدادات اختيارية

// ===== الدالة كقيمة: function expression =====
let multiply = function(a, b) {
  return a * b;
};
console.log(multiply(4, 5));   // 20
// مفيش اسم بعد كلمة function
// اللي فات كان function declaration
// الفرق التقني هنشوفه في موضوع hoisting قدام

// ===== arrow functions: الشكل الحديث (ES6) =====
let divide = (a, b) => {
  return a / b;
};
console.log(divide(10, 2));   // 5
// السهم => بيقول: المدخلات دي تدخل، والكود ده يتنفذ
// ده اللي هيغلب على كل كود React

// ===== اختصارات الـ arrow =====
let square = x => x * x;   // implicit return من غير معقوفين
console.log(square(6));    // 36
let sayHi = () => "أهلًا"; // مفيش مدخلات = قوسين فاضيين
console.log(sayHi());
// سطر واحد بيرجع قيمة؟ شيل المعقوفين والـ return
// parameter واحد؟ شيل قوسين المدخلات

// ===== scope: حدود الرؤية =====
let appName = "متجرنا";   // فوق خالص
function test() {
  let secret = "سر";
  console.log(secret);     // شغال جوه
  console.log(appName);    // شغال — جوه بيشوف بره
}
test();
// console.log(secret);    // خطأ أحمر: secret is not defined
// القاعدة: جوه بيشوف بره، بره مبيشوفش جوه
