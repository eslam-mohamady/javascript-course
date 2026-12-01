// lesson-17/app.js — الـ Closures و this

// ===== نراجع قاعدة الـ scope =====
// الدالة بتشوف المتغيرات اللي براها — والعكس غلط
// سؤال: دالة اتعملت جوه دالة واترجعت واتخزنت،
// والدالة الأم خلصت وماتت — المتغيرات بتروح فين؟
// الإجابة: مبتروحش في حتة
// الدالة بتحمل شنطة فيها كل اللي كان حواليها لحظة خلقها
// الشنطة دي اسمها closure

// ===== أول closure بإيدك =====
function counter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
let myCounter = counter();
console.log(myCounter());   // 1
console.log(myCounter());   // 2
console.log(myCounter());   // 3
// count عايشة ومخبوءة — محدش يوصلها غير عن طريق الدالة

// ===== ليه ده مهم؟ خصوصية وذاكرة =====
// count متغير خاص — مفيش كود يغيره غير myCounter
// دوال بتصنع دوال متخصصة:
function multiplier(factor) {
  return function(number) {
    return number * factor;
  };
}
let double = multiplier(2);
let triple = multiplier(3);
console.log(double(5));   // 10
console.log(triple(5));   // 15
// كل واحدة فاكرة الـ factor بتاعها من شنطتها

// ===== غلطة اللفات الكلاسيكية =====
let funcs = [];
for (let i = 0; i < 3; i++) {
  funcs.push(function() { console.log(i); });
}
funcs[0](); funcs[1](); funcs[2]();   // 0 1 2
// بـ var القديمة كانوا هيطبعوا نفس الرقم الأخير
// let جوه اللفة بتعمل i جديدة لكل لفة
// القاعدة: جوه اللفات let دايمًا — وانسَ var للأبد

// ===== this: صاحب السياق =====
// this بيتحدد بطريقة النداء مش بمكان الكتابة
let user = {
  name: "Eslam",
  greet() {
    console.log(`أهلًا أنا ${this.name}`);
  }
};
user.greet();   // Eslam
// نداء method على object = this هو الـ object
// ده الاستخدام 90% من الوقت

// ===== الكارثة: لما الدالة تنفصل عن صاحبها =====
let greetFunc = user.greet;
greetFunc();   // undefined — this ضاعت
// الدالة اتنادت من غير صاحب
// طريقة النداء اتغيرت فـ this اتغيرت
// بيحصل كتير لما تبعت method كـ callback
// في addEventListener أو setTimeout

// ===== arrow functions و this: الزواج السعيد =====
// الـ arrow مالهاش this خاص بيها
// بتاخد this من المكان اللي اتكتبت فيه
// عشان كده في الـ callbacks بنستخدم arrow:
//   btn.addEventListener("click", e => { ... })
// القاعدة العملية:
//   method على object = function عادية
//   callback جوه كود = arrow

// ===== الحكم اليدوي: call و apply =====
greetFunc.call(user);   // Eslam — this بالعافية
// call: أول argument هو this، وبعده المدخلات بفواصل
// apply: نفس الفكرة بس المدخلات كـ array واحدة
//   func.apply(user, [arg1, arg2])
// الفرق بينهم في شكل المدخلات بس

// ===== bind: نسخة مربوطة للأبد =====
let boundGreet = user.greet.bind(user);
boundGreet();   // Eslam — فين وامتى
// call و apply بينادوا على طول
// bind بيرجع نسخة جديدة مربوطة بـ this للأبد
// اللي بتتحط في addEventListener عشان الـ method
// تفضل مربوطة بصاحبها

// ===== مثال يجمعهم كلهم: عداد زرار =====
// في index.html: button#countBtn و p#countText
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}
let next = makeCounter();
let countBtn = document.getElementById("countBtn");
let countText = document.getElementById("countText");
countBtn.addEventListener("click", () => {
  countText.textContent = `العداد: ${next()}`;
});
// العداد مخبوء في closure محدش يبوظه من بره
