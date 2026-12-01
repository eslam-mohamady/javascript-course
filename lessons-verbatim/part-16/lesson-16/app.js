// lesson-16/app.js — تحت الغطاء

// ===== الحقيقة الأولى =====
// Java و PHP: الـ class حجر أساس
// JavaScript: objects — وكل object مربوط بـ object تاني
// اسمه الـ prototype بيرث منه الخواص
// كلمة class ماهي إلا تغليف حلو نزل في ES6
// لما تفهم الـ prototype، الـ class ميبقاش فيه سر

// ===== نلمس الـ prototype بإيدنا =====
let animal = { eats: true };
let rabbit = { jumps: true };
console.log(rabbit.eats);   // undefined
// لو سألت عن خاصية مش موجودة،
// JavaScript بتدور في الـ prototype بتاعه
// جوه الـ class: الـ methods على الـ prototype مش على كل نسخة

// ===== ليه الـ methods على الـ prototype؟ =====
class User {
  constructor(name) { this.name = name; }
  greet() { console.log(`أهلًا أنا ${this.name}`); }
}
let u1 = new User("Eslam");
let u2 = new User("Sara");
console.log(u1.greet === u2.greet);  // true — نفس الدالة حرفيًا
console.log(u1 === u2);              // false — نسختين مختلفتين
// greet اتخزنت مرة واحدة على User.prototype
// البيانات لكل نسخة، والأفعال مشتركة

// ===== سلسلة الوراثة: prototype chain =====
// البحث عن method بيمشي:
//   1) النسخة نفسها
//   2) Admin.prototype
//   3) User.prototype
//   4) Object.prototype — اللي فوق خالص
//   5) مش موجودة؟ undefined
// extends ماهي إلا ترتيب السلم ده

// ===== static: بتخص الـ class مش النسخ =====
class Counter {
  static count = 0;
  constructor() { Counter.count++; }
  static createGuest() { return new Counter(); }
}
new Counter(); new Counter(); new Counter();
console.log(Counter.count);   // 3
// بنقول اسم الـ class مش this — ملك القالب
// counterInstance.count — undefined

// ===== private: خواص محدش يقرب منها =====
class BankAccount {
  #balance = 0;
}
// علامة الشباك # قبل الاسم = خصوصية حقيقية
// جوه الـ class: this.#balance
// من بره: account.#balance — SyntaxError من أساسه
// زمان كانوا بيحطوا _ قبل الاسم كاتفاق اجتماعي بس

// ===== نكمل الحساب: deposit و withdraw =====
class Account {
  #balance = 0;
  deposit(amount) {
    if (amount <= 0) { throw new Error("مبلغ غير صالح"); }
    this.#balance += amount;
    return this.#balance;
  }
  withdraw(amount) {
    if (amount > this.#balance) { throw new Error("رصيد مش كفاية"); }
    this.#balance -= amount;
  }
}
// encapsulation: الداتا محبوسة — التعامل من أبواب رسمية بس

// ===== getters: خواص بتتحسب =====
class Account2 {
  #balance = 0;
  get balance() { return this.#balance; }
}
// account.balance من غير قوسين — للقري بس
// مفيش set يعني مفيش تعديل
// شكلها خاصية وجوهرها حساب — كل قري يحسب طازة

// ===== setters: بوابة التعديل =====
class Account3 {
  #name = "";
  set name(value) {
    if (value.trim() === "") { throw new Error("اسم فاضي"); }
    this.#name = value;
  }
}
// account.name = "جديد" — كأنه تعديل عادي
// بس في الخلفية الـ setter شغال وفاحص
// get و set مع بعض: تحكم كامل من غير ما بره يحس

// ===== الطريقة القديمة: constructor functions =====
// قبل ES6 مكانش فيه class:
//   function User(name) { this.name = name; }
//   User.prototype.greet = function() { ... };
//   let u = new User("Eslam");
// نفس اللي اتعلمناه بشكل أقدم:
// الدالة هي الـ constructor، والإضافات على prototype الـ methods
// مش هتكتب كده بس لازم تقراه في الكود العتيق
