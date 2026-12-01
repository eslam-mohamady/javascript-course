// lesson-10/app.js — الـ DOM

// ===== المفتاح الرئيسي: document =====
let title = document.getElementById("title");
console.log(title);
// title ده مش نص — ده العنصر الحي نفسه
// غيره يتغير في الصفحة على طول

// ===== الأداة الأشمل: querySelector =====
let t2 = document.querySelector("#title");   // شباك = id
let info = document.querySelector(".info");   // نقطة = class
let p = document.querySelector("p");          // اسم وسم
let all = document.querySelectorAll("p");     // كل المطابقين
all.forEach(el => console.log(el));
// قواعد CSS نفسها — querySelector أداتنا الأساسية

// ===== نغير الكلام: textContent و innerHTML =====
title.textContent = "عنوان جديد من JavaScript";
let box = document.getElementById("box");
box.innerHTML = "<strong>مهم</strong>";   // بولد حقيقي
// textContent: نص بريء، أي وسوم بتتعرض كحروف
// القاعدة الأمنية: مع بيانات الناس استخدم textContent دايمًا

// ===== نغير الشكل: style =====
box.style.backgroundColor = "yellow";
box.style.padding = "20px";
box.style.borderRadius = "10px";
// خصائص CSS اللي فيها شرطة بتتكتب camelCase
// سريع وسهل — بس للتغيير الكبير فيه طريقة أنضف

// ===== classList =====
box.classList.add("highlight");     // شغل الـ class
// box.classList.remove("highlight"); // طفيه
// box.classList.toggle("highlight"); // بدل حالته
// box.classList.contains("highlight") // هل موجود؟

// ===== الصفات: getAttribute و setAttribute =====
// ضفنا وسم img فاضي في الصفحة
let pic = document.querySelector("#pic");
pic.setAttribute("src", "https://placehold.co/200x100");
pic.setAttribute("alt", "صورة جت من الكود");
// الصورة ظهرت من الكود بعد refresh

// ===== نخلق عناصر من العدم =====
let li = document.createElement("li");   // 1) اصنع
li.textContent = "عنصر جديد";            // 2) حط المحتوى
let list = document.getElementById("list");
list.append(li);                          // 3) الزق في مكانه
// دي الطريقة اللي بتترسم بيها المنتجات والرسايل

// ===== نلف ونرسم قائمة كاملة =====
let items = ["لابتوب", "ماوس", "كيبورد"];
items.forEach(product => {
  let li = document.createElement("li");
  li.textContent = product;
  list.append(li);
});
// داتا بتتحول لعناصر في الصفحة — قلب أي واجهة ويب

// ===== نمسح: remove =====
let firstLi = document.querySelector("li");
firstLi.remove();
// list.innerHTML = "";   // مسح كل المحتوى بضربة واحدة
// remove لعنصر واحد — تفضية innerHTML لإعادة الرسم
