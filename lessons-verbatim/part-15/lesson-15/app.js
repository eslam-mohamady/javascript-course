// lesson-15/app.js — الـ Classes والوراثة

// ===== أول class =====
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
// constructor بتشتغل لوحدها أول ما تصنع نسخة
// this معناها النسخة اللي بتتصنع دلوقتي

// ===== نصنع نسخ: new =====
let user1 = new User("Eslam", 25);
let user2 = new User("Sara", 23);
console.log(user1.name, user2.name);
// new بتصنع object فاضي وتشغل الـ constructor عليه

// method جوه الـ class (ضفناها تحت الـ constructor):
//   greet() {
//     console.log(`أهلًا أنا ${this.name} وعندي ${this.age} سنة`);
//   }
// user1.greet();  user2.greet(); — كل نسخة بتتكلم عن نفسها

// ===== قيم افتراضية وتحقق في الـ constructor =====
// constructor(name, age = 18) {
//   if (age < 0) {
//     throw new Error("السن لازم يكون رقم موجب");
//   }
//   this.name = name;
//   this.age = age;
// }
// خلي الـ object يتولد سليم — متصلحوش بعدين

// ===== methods بتشتغل على بيانات النسخة =====
// birthday() {
//   this.age++;
//   console.log(`عيد ميلاد سعيد يا ${this.name} — بقيت ${this.age}`);
// }
// user1.birthday();  user1.birthday();
// السن بيزيد مرة مرة — الداتا جوه النسخة نفسها بتتغير
// روح الـ OOP: البيانات والأفعال عليها في مكان واحد

// ===== الوراثة: extends =====
class Admin extends User {
  constructor(name, age, permissions) {
    super(name, age);
    this.permissions = permissions;
  }
}
// super بتنادي constructor الأب يجهز جزءه
// نسيت super في class وارث؟ خطأ — قاعدة صارمة

// ===== الابن بيرث كل حاجة =====
let admin = new Admin("Omar", 30, ["delete users", "edit posts"]);
console.log(admin.name);   // من الأب
// admin.greet();           // method الأب شغالة

// method خاصة بالابن:
//   canDo(action) {
//     return this.permissions.includes(action);
//   }
// admin.canDo("delete users") — true
// الأب فيه المشترك، والابن بيزود المميز

// ===== تعديل سلوك الأب: override =====
// في Admin اكتب method بنفس الاسم:
//   greet() {
//     super.greet();
//     console.log("أنا أدمن كمان");
//   }
// النسخة الجديدة بتغطي القديمة
// super.greet() بتنادي نسخة الأب — مدت السلوك مش بدلته

// ===== instanceof: إنت ابن مين؟ =====
console.log(admin instanceof Admin);  // true
console.log(admin instanceof User);   // true — ابن الأب
console.log(user1 instanceof Admin);  // false
// مفيدة لما دالة بتستقبل أنواع مختلفة

// ===== امتى classes وامتى objects عادية =====
// object بيتعمل مرة واحدة؟ اكتبه معقوفين على طول
// class لما يكون فيه نسخ كتير من نفس النوع:
//    مستخدمين، منتجات، طلبات
// أو لما يكون فيه سلوك مرتبط بالبيانات
// في React الكود بيميل للدوال والـ objects البسيطة
// الـ classes أداة في الشنطة مش دين

// ===== مثال شامل =====
class Product {
  constructor(name, price, stock) {
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
  totalPrice() {
    return this.price * this.stock;
  }
  sell() {
    if (this.stock === 0) {
      throw new Error("المنتج خلص");
    }
    this.stock--;
  }
}
class DigitalProduct extends Product {
  constructor(name, price, stock, downloadLink) {
    super(name, price, stock);
    this.downloadLink = downloadLink;
  }
}
let p = new Product("كتاب", 100, 3);
let d = new DigitalProduct("كورس", 500, 10, "https://...");
p.sell();
console.log(p.totalPrice(), d.totalPrice());
