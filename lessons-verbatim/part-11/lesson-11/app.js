// lesson-11/app.js — الأحداث

// ===== أول حدث: addEventListener =====
let btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  console.log("اتداس عليا");
});
// كل دوسة بتطبع سطر في الـ console — الصفحة بقت بتسمعك

// ===== ليه addEventListener مش onclick =====
// btn.onclick = دالة — طريقة قديمة: رد واحد بس للحدث
// onclick جوه وسم الـ HTML — بتخلط HTML بالـ JavaScript
// addEventListener: أكتر من رد على نفس الحدث
// والكود كله في ملف واحد منظم — استخدمها دايمًا

// ===== object الحدث: event =====
btn.addEventListener("click", (e) => {
  console.log(e.target);
});
// الـ e اختصار event — هدية بتوصل أول parameter
// target: أنهي عنصر اتعمل عليه الحدث فعلًا

// ===== نغير الصفحة ردًا على الدوس =====
let msg = document.getElementById("msg");
let count = 0;
btn.addEventListener("click", () => {
  count++;
  msg.textContent = `الزرار اتداس ${count} مرة`;
});
// حدث، منطق، تعديل في الشاشة — تفاعل حقيقي

// ===== أحداث الكتابة: input =====
let taskInput = document.getElementById("taskInput");
taskInput.addEventListener("input", (e) => {
  console.log(e.target.value);
});
// value بترجع النص اللي جوه الخانة دلوقتي
// أساس البحث الفوري اللي بيظهر نتايج وإنت بتكتب

// ===== حدث الفورم: submit و preventDefault =====
let taskForm = document.getElementById("taskForm");
let taskList = document.getElementById("taskList");
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
});
// المتصفح طبيعته يعمل refresh عند الإرسال
// preventDefault: انا هتصرف، متعملش refresh

// ===== نضيف مهمة من الفورم للقائمة =====
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let text = taskInput.value.trim();
  if (text === "") {
    return;
  }
  let li = document.createElement("li");
  li.textContent = text;
  taskList.append(li);
  taskInput.value = "";
});
// أول تطبيق تفاعلي كامل

// ===== event delegation: رد واحد على الأب =====
taskList.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    e.target.parentElement.remove();
  }
});
// parentElement هو الـ li أب الزرار اللي اتداس عليه
// رد واحد بيخدم كل الأزرار الحالية والجديدة

// ===== زرار المسح جوه رد الـ submit =====
// في رد الإضافة اللي فات، قبل taskList.append(li):
//   let delBtn = document.createElement("button");
//   delBtn.textContent = "x";
//   li.append(delBtn);
// كل مهمة جديدة بتنزل ومعاها زرارها
// ورد الـ delegation بيمسحها — أقل من 20 سطر
