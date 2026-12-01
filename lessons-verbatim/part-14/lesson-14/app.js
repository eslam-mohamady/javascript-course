// lesson-14/app.js — ES6+ والـ Modules

// ===== spread مع الـ arrays: التلات نقط =====
let a = [1, 2, 3];
let b = [...a, 4, 5];
console.log(b);   // [1, 2, 3, 4, 5]
// نسخ قائمة من غير ربط بالأصل
// لزق قائمتين: [...الأولى, ...التانية]
// فاكر نسخ قبل sort؟ دي هي الأداة

// ===== spread مع الـ objects =====
let user = { name: "Eslam", age: 25 };
let updated = { ...user, age: 26, city: "Cairo" };
console.log(updated);
// object جديد: كل خواص القديم + age متعدلة + city مضافة
// اللي بتتكتب بعد الـ spread بتكسب وبتغطي القديمة
// انسخ وعدل خاصية — شريان الحياة في React state

// ===== rest: توأم الـ spread بالعكس =====
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2));          // 3
console.log(sum(1, 2, 3, 4, 5)); // 15
// spread بتفض — rest بتجمع
// نفس الشكل، مكان الاستخدام بيحدد المعنى

// ===== destructuring الـ arrays =====
let [first, second] = a;
console.log(first, second);   // 1 2 — بالترتيب مش بالاسم
let [head, ...tail] = a;
console.log(head);   // 1
console.log(tail);   // [2, 3]
// useState في React بترجع زوج وبتتفك بالظبط كده

// ===== optional chaining: علامة الاستفهام المنقذة =====
let order = { customer: null };
// order.customer.address.city — TypeError أحمر!
console.log(order.customer?.address?.city);   // undefined بهدوء
// لو اللي قبل العلامة null أو undefined:
// وقف وارجع undefined من غير ما تكسر
// بتحميك مع داتا API اللي بتفتقد خواص

// ===== nullish coalescing: علامتي الاستفهام =====
let username = user.name ?? "زائر";
console.log(username);
let score = 0;
console.log(score || 10);   // 10 — || بتعتبر الصفر غياب!
console.log(score ?? 10);   // 0 — ?? أدق
// ?? بتستبدل بس لما القيمة null أو undefined بجد

// ===== المشكلة اللي modules بتحلها =====
// كودنا كله في app.js واحد — مشروع حقيقي فيه مئات الملفات
// modules: كل ملف بيصدر اللي عايز يشاركه
// والملفات التانية بتستورده
// شرطين للمتصفح:
//   1) وسم الـ script عليه type="module"
//   2) المشروع يتفتح من سيرفر محلي مش دبل كليك
