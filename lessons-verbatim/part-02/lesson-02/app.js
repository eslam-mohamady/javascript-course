// lesson-02/app.js — المتغيرات وأنواع البيانات

let name = "Eslam";
// let = اعملي متغير جديد، و = حط القيمة جوه الاسم
// أي نص في JavaScript لازم يتحط جوه علامتي تنصيص
console.log(name);   // بنطبع قيمة المتغير مش الكلمة نفسها

name = "Ahmed";
// مكتبناش let تاني — let بتتكتب مرة واحدة بس وقت الخلق
console.log(name);   // Ahmed — القراءة من فوق لتحت سطر سطر

// ===== إزاي تسمي صح =====
// القواعد اللازمة: الاسم يبدأ بحرف إنجليزي أو _ أو $
// مينفعش يبدأ برقم، ومفيهوش مسافات، ومش كلمة محجوزة زي let
// العادات المحبوبة: camelCase زي firstName و userAge
// والاسم يوصف اللي جواه: age أحسن من x ألف مرة
// let 1name = "x";   // لو شيلت الكومنت: SyntaxError أحمر في الـ console

// ===== النوع الأول: string =====
let job = "Laravel Developer";   // علامتي تنصيص عادية
let city = 'Cairo';               // أو مفردة — الاتنين string
let empty = "";                  // string فاضية وصحيحة تمامًا
console.log(job);
console.log(city);

// ===== النوع التاني: number =====
let age = 25;        // من غير أي تنصيص
let price = 19.99;   // مفيش فرق بين صحيح وكسور — كلهم number
// لو كتبت الرقم جوه تنصيص يبقى نص شكله رقم، مش رقم!
console.log(age);
console.log(price);

// ===== النوع التالت: boolean =====
let isStudent = true;    // صح — كلمة محجوزة من غير تنصيص
let hasJob = false;      // غلط
// الـ boolean أساس أي قرار: هل المستخدم مسجل؟ هل المنتج متوفر؟
console.log(isStudent);
console.log(hasJob);

// ===== undefined و null =====
let futurePlan;
console.log(futurePlan);   // undefined — المتغير موجود بس محدش حط فيه قيمة
let middleName = null;     // null — قيمة فاضية عن قصد، إنت اللي حطيتها
// undefined الجهاز بيحطها، و null إنت بتحطها

// ===== typeof: إنت نوعك إيه؟ =====
console.log(typeof name);        // string
console.log(typeof age);         // number
console.log(typeof isStudent);   // boolean
console.log(typeof futurePlan);  // undefined
console.log(typeof null);        // object — غلطة تاريخية مشهورة من التسعينات!

// ===== JavaScript لغة متساهلة =====
let thing = 10;
thing = "10";   // غيرنا النوع من number لـ string — واللغة مزعلتش
// الحرية دي مصدر دوخة — عشان كده فيه TypeScript بتمنعها
// NaN = Not a Number: بتظهر لما تعمل حساب على حاجة مش رقم (الجزء الجاي)
