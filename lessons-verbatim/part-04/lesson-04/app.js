// lesson-04/app.js — الشروط والمنطق

// ===== strict equality: تلات علامات يساوي =====
console.log(5 === 5);       // true
console.log(5 === "5");     // false — واحدة رقم والتانية نص

// ===== loose equality: علامتين بس =====
console.log(5 == "5");      // true — بتحول الأنواع قبل المقارنة!
// القاعدة: دايمًا ===  وانسَ اللي بعلامتين

// ===== باقي علامات المقارنة =====
// !==  مش متساويين (strict)
// >   أكبر من        <   أصغر من
// >=  أكبر من أو يساوي   <=  أصغر من أو يساوي

let age = 20;
console.log(age >= 18);   // true
// كل علامات المقارنة نتيجتها boolean: true أو false

// ===== أول شرط: if =====
if (age >= 18) {
  console.log("مسموح ليك بالدخول");
}
// لو age = 15 الشرط يطلع false
// والكود اللي جوه المعقوفين يتخطى خالص

// ===== else و else if: مثال الدرجات =====
let grade = 85;
if (grade >= 90) {
  console.log("امتياز");
} else if (grade >= 75) {
  console.log("جيد جدًا");
} else if (grade >= 50) {
  console.log("مقبول");
} else {
  console.log("راسب");
}
// الفحص من فوق لتحت — أول شرط صح بينفذ ويقفل

// ===== واو الجمع: && =====
let hasTicket = true;
let hasId = true;
if (hasTicket && hasId) {
  console.log("اتفضل ادخل السينما");
}
// لازم ده وده — لو واحدة false مش هيعدي

// ===== أو: || =====
let hasCash = false;
let hasCard = true;
if (hasCash || hasCard) {
  console.log("تقدر تدفع");
}

// ===== النفي: ! =====
if (!hasCash) {
  console.log("مفيش كاش");   // دي اللي هتتنفذ
}

// ===== truthy و falsy =====
// falsy: false — 0 — "" — null — undefined — NaN
// أي حاجة تانية truthy
if ("") {
  console.log("اتنفذ");   // مش هيتنفذ: النص الفاضي falsy
}
if ("hi") {
  console.log("اتنفذ");   // هيتنفذ: نص فيه حرف truthy
}
// if (username) معناها: لو فيه قيمة حقيقية اعمل كذا

// ===== شروط مركبة بقوسين =====
let hasAccount = true;
let isAdmin = false;
if ((age >= 18 && hasAccount) || isAdmin) {
  console.log("تسجيل دخول ناجح");
}
// اقراها: يا يكون عنده 18 وعنده حساب، يا يكون أدمن
// القوسين بتحميك من غلطات الترتيب

// ===== ternary operator: الاختصار الشهير =====
let message = age >= 18 ? "كبير" : "صغير";
console.log(message);   // كبير
// الشرط؟ يبقى ده. لا؟ يبقى ده.
// للاختيارات البسيطة بس — مش للقرارات المعقدة

// ===== switch: قيمة واحدة مقابل احتمالات =====
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("أول الأسبوع");
    break;
  case "Friday":
    console.log("الويك إند");
    break;
  default:
    console.log("يوم عادي");
}
// لازم break بعد كل case وإلا الكود يكمل تحت
// switch بيقارن بمقارنة strict زي ===
