// lesson-09/app.js — الـ Objects

// ===== أول object =====
let user = {
  name: "Eslam",
  age: 25,
  isAdmin: false
};
console.log(user);
// المفتاح key أو property — والقيمة أي نوع

// ===== الوصول بالنقطة: dot notation =====
console.log(user.name);   // Eslam
console.log(user.age);    // 25
user.age = 26;            // تغيير قيمة
user.city = "Cairo";     // إضافة صفة جديدة
delete user.isAdmin;      // مسح صفة
console.log(user);

// ===== الوصول بالقوس المربع =====
console.log(user["name"]);   // نفس النتيجة
user["first-name"] = "Eslam";   // مفتاح فيه حروف خاصة
let key = "age";
console.log(user[key]);   // 26 — المفتاح جاي من متغير
// بنسأل عن مفتاح مش عارفين اسمه غير وقت التشغيل

// ===== objects جوه objects =====
let order = {
  id: 101,
  customer: { name: "Sara", phone: "0100..." },
  items: ["ماوس", "كيبورد"]
};
console.log(order.customer.name);   // Sara
console.log(order.items[0]);        // ماوس
// اقرا التسلسل من الشمال لليمين: الطلب، عميله، اسمه

// ===== الشكل الملك: array فيها objects =====
let users = [
  { id: 1, name: "Eslam", active: true },
  { id: 2, name: "Sara", active: false },
  { id: 3, name: "Omar", active: true }
];
let activeNames = users
  .filter(user => user.active)
  .map(user => user.name);
console.log(activeNames);   // ["Eslam", "Omar"]

// ===== methods و this =====
let person = {
  name: "Eslam",
  greet: function() {
    console.log(`أهلًا أنا ${this.name}`);
  }
};
person.greet();
// this جوه method بتشاور على الـ object صاحب الدالة

// ===== Object.keys و values و entries =====
console.log(Object.keys(user));     // أسماء المفاتيح
console.log(Object.values(user));   // القيم
console.log(Object.entries(user));  // مفتاح وقيمته جنب بعض
Object.keys(user).forEach(key => {
  console.log(key, user[key]);
});
// لما تلف على object مش عارف مفاتيحه مسبقًا

// ===== destructuring: الفك السحري =====
let { name, age } = user;
console.log(name);   // من غير user.
let { city = "Cairo" } = user;   // قيمة افتراضية
console.log(city);
// المعقوفين على شمال اليساوي: طلع الخواص في متغيرات

// ===== destructuring في مدخلات الدوال =====
function printUser({ name, age }) {
  console.log(`${name} عنده ${age} سنة`);
}
printUser(user);
// الدالة فكت الـ object في نفس لحظة الاستلام
// الشكل ده في أول سطر من كل React component

// ===== JSON: لغة التخاطب بين الأجهزة =====
let jsonText = JSON.stringify(user);
console.log(jsonText);   // سطر نص واحد
let back = JSON.parse(jsonText);
console.log(back.name);   // رجع object تاني
// هنستخدمهم في التخزين المحلي ومع الـ API
