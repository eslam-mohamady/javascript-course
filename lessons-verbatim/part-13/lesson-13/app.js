// lesson-13/app.js — الكود الـ Asynchronous

// ===== نحس بالمشكلة بـ setTimeout =====
console.log("واحد");
setTimeout(() => {
  console.log("اتنين");
}, 2000);
console.log("تلاتة");
// الناتج: واحد، تلاتة، وبعدين بعد ثانيتين اتنين
// setTimeout سلمت الشغلانة للمتصفح والكود كمل

// ===== نفس الفكرة في الشغل الحقيقي =====
// طلب للسيرفر بياخد وقت مجهول — مش ثانيتين ثابتين
// زمان: callbacks جوه callbacks جوه callbacks
//    سلم نايم على جنبه اسمه callback hell
// جاي عصر الـ Promises حل المشكلة
// وبعدين async و await خلّاها أسهل لسه

// ===== إيه هو الـ Promise =====
// إيصال استلام — حالة من تلاتة:
//   pending    لسه شغال
//   fulfilled  خلص بنجاح ومعاه النتيجة
//   rejected   فشل ومعاه سبب
// بتمسك الإيصال وتقوله:
//   then   لما تنجح اعمل كذا
//   catch  لو فشل اعمل كذا

// ===== fetch: بنكلم الإنترنت بجد =====
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => console.log(data));
// الـ then الأولى: الرد الخام
// response.json بتحوله لداتا حقيقية — ودي برضه promise
// الـ then التانية: الداتا النهائية — 10 مستخدمين

// ===== لو السيرفر زعل: catch =====
fetch("https://jsonplaceholder.typicode.com/wrong-url")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log("حصلت مشكلة", error.message));
// نفس فلسفة try و catch بأسلوب الـ promises
// جرب الرابط الغلط وبعدين رجع الصح

// ===== البديل الأجمل: async و await =====
async function loadUsers() {
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
  let users = await response.json();
  console.log(users);
}
loadUsers();
// async: الدالة دي جواها شغل بيستنى
// await: استنى هنا لحد ما الـ promise يخلص
// await ميتكتبش غير جوه دالة عليها async

// ===== الأخطاء مع async/await: try و catch رجعوا =====
async function loadUsersSafe() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    console.log(users);
  } catch (error) {
    console.log("فشل التحميل", error.message);
  }
}
// promises ليها then/catch — async/await ليها try/catch
// وشين لنفس العملة — والحديث async/await بيغلب

// ===== نرسم المستخدمين + حالة التحميل =====
let loadBtn = document.getElementById("loadBtn");
let status = document.getElementById("status");
let usersList = document.getElementById("usersList");
loadBtn.addEventListener("click", async () => {
  status.textContent = "جاري التحميل...";
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    users.forEach(user => {
      let li = document.createElement("li");
      li.textContent = user.name;
      usersList.append(li);
    });
    status.textContent = "تم";
  } catch (error) {
    status.textContent = "حصلت مشكلة، حاول تاني";
  } finally {
    // إخفاء مؤشر التحميل في كل الأحوال
  }
});

// ===== أكتر من طلب مع بعض: Promise.all =====
async function loadAll() {
  let [usersRes, postsRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/posts")
  ]);
  let users2 = await usersRes.json();
  let posts = await postsRes.json();
  console.log(users2.length, posts.length);
}
// الاتنين طلعوا مع بعض — للطلبات المستقلة عن بعضها
