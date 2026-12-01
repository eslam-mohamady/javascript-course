// lesson-12/app.js — معالجة الأخطاء

// ===== نشوف الكارثة الأول =====
let data = JSON.parse("{broken json");
// خطأ أحمر: SyntaxError
console.log("الجملة دي متطبعتش خالص");
// الخطأ غير المعالج بيوقف الكود كله اللي بعده
// تخيل ده في نص صفحة checkout — كل اللي بعده مات

// ===== try و catch: شبكة الأمان =====
try {
  let data2 = JSON.parse("{broken json");
} catch (error) {
  console.log("فيها مشكلة");
}
console.log("الكود كمل عادي");
// الخطأ الأحمر اختفى — اللي بعد الكارثة كمل

// ===== object الخطأ =====
try {
  JSON.parse("{broken");
} catch (error) {
  console.log(error.message);   // وصف المشكلة
  console.log(error.name);      // SyntaxError
}
// في الشغل الحقيقي: يتسجل في logs
// والمستخدم يشوف رسالة لطيفة بدل صفحة مكسورة

// ===== أشهر أنواع الأخطاء =====
// TypeError: قيمة اتستخدمت بطريقة مش ليها
//    undefined.name
// ReferenceError: اسم مش موجود أصلًا
//    console.log(x);
// SyntaxError: الكود نفسه مكتوب غلط (JSON المكسور)
// RangeError: رقم خرج عن حدود منطقية
// المهم تقري الرسالة: الاسم نوع المشكلة، ورقم السطر فين

// ===== throw: ارمي خطأ بنفسك =====
function setAge(age) {
  if (typeof age !== "number" || age < 0) {
    throw new Error("السن لازم يكون رقم موجب");
  }
  console.log(`السن اتسجل: ${age}`);
}
try {
  setAge("خمسة");
} catch (error) {
  console.log(error.message);   // رسالتك إنت
}
// الدالة بتحمي نفسها — ترفض الداتا الغلط بدري

// ===== finally: اللي لازم يحصل مهما كان =====
try {
  setAge(25);
} catch (error) {
  console.log(error.message);
} finally {
  console.log("بيتنفذ في الحالتين");
}
// الاستخدام الكلاسيك: التنضيف
// قدام في الـ async: نطفي علامة التحميل سواء نجح أو فشل

// ===== مثال كامل: قارئ JSON آمن =====
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}
console.log(safeParse("{\"a\":1}"));   // object
console.log(safeParse("مش json"));        // null من غير أحمر
// defensive coding: افترض إن المدخلات ممكن تبوظ

// ===== الأخطاء المنطقية مش بترمي نفسها =====
console.log(10 / 0);        // Infinity مش خطأ!
console.log(undefined + 5); // NaN
// قيم غلط ساكتة — أخطر من الأحمر لأنها بتكمل بهدوء
// الحماية: افحص بنفسك
let result = 10 / 0;
if (isNaN(result) || !isFinite(result)) {
  throw new Error("نتيجة غير صالحة");
}

// ===== إزاي تقرأ الـ stack trace =====
function inner() {
  throw new Error("كارثة جوه");
}
function outer() {
  inner();
}
// outer(); — الـ trace بيبين السلسلة كلها
// أول سطرين: رسالة الخطأ ومكانه (ملف وسطر وعمود)
// دي أداة التحقيق اللي هتعيش معاها

// ===== امتى try و امتى لأ =====
// try/catch للفشل المتوقع الخارج عن إيدك:
//    قراءة JSON، طلبات شبكة، ملفات
// مش للتحكم في منطق عادي:
//    هل المستخدم كتب رقم؟ if مع isNaN مش try
// أسوأ عادة: catch فاضية من غير حتى console.log
// على الأقل سجل الخطأ — متبلعوش في الصمت
