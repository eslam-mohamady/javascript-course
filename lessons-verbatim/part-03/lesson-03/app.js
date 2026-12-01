// lesson-03/app.js — النصوص والأرقام والعمليات

let firstName = "Eslam";
let lastName = "Mohamady";
let fullName = firstName + " " + lastName;
// علامة + بين نصين = الصقهم في بعض (concatenation)
// لاحظ نص المسافة في النص — لولاه الاسم هيطلع ملزوق
console.log(fullName);   // Eslam Mohamady

// ===== template literals: الطريقة الأحلى =====
let age = 26;
let greeting = `أهلا يا ${firstName}، عندك ${age} سنة`;
// جوه الـ backticks: ${} بيحط قيمة المتغير مكانه
// مش لازم + ولا تفتكر المسافات — دي طريقتنا الأساسية من النهارده
console.log(greeting);

// ===== دوال جاهزة على النصوص =====
let msg = "أهلا بالعالم";
console.log(msg.length);       // عدد الحروف — خاصية، مفيش قوسين
console.log(msg.toUpperCase());
console.log(msg.toLowerCase());
console.log("   مسافات زيادة   ".trim());   // بتشيل الزيادة من الأول والآخر
console.log(msg);   // الأصلي زي ما هو — كلهم بيرجعوا نسخة جديدة

// ===== نقص وندور ونبدل =====
console.log(msg.slice(0, 4));        // قص من مكان لمكان — العد من صفر
console.log(msg.includes("عالم"));   // true لو موجودة و false لو لأ
console.log(msg.replace("بالعالم", "يا عالم"));   // بتبدل أول نص بالتاني
// العدة دي في الشنطة: المهم تعرف إنها موجودة وترجعلها لما تحتاج

// ===== حسابات الأرقام =====
let a = 10;
let b = 3;
console.log(a + b);   // 13
console.log(a - b);   // 7
console.log(a * b);   // 30
console.log(a / b);   // 3.3333...
console.log(a % b);   // 1 — modulus: باقي القسمة (زوجي ولا فردي؟)

// ===== ترتيب العمليات =====
console.log(2 + 3 * 4);    // 14 مش 20 — الضرب بيتعمل الأول
console.log((2 + 3) * 4);  // 20 — القوسين بتجبر الترتيب
// القاعدة الذهبية: شكيت في الترتيب؟ حط قوسين — مفيش عيب في كده

// ===== اختصارات هتشوفها في كل كود الدنيا =====
let score = 0;
score += 5;   // score = score + 5
score -= 2;
score *= 3;
score++;      // بتزود واحد
score--;      // بتنقص واحد
console.log(score);

// ===== Math: صندوق الأدوات الحسابية =====
console.log(Math.round(4.6));   // 5 — لأقرب عدد صحيح
console.log(Math.floor(4.9));   // 4 — لتحت دايمًا
console.log(Math.ceil(4.1));    // 5 — لفوق دايمًا
console.log(Math.random());     // عشوائي بين 0 و 1
console.log(Math.floor(Math.random() * 10) + 1);   // نرد من 1 لـ 10

// ===== تحويل النص لرقم =====
console.log("5" + 5);            // 55 — زائد مع نص معناها لصق!
console.log(Number("5") + 5);    // 10 — حوّل الأول
console.log(parseInt("42"));       // 42
console.log(parseFloat("19.99"));  // 19.99
console.log(Number("تفاح"));     // NaN — النص مش رقم أصلًا
console.log(isNaN("تفاح"));      // true

// ===== تمرين: حاسبة الفاتورة =====
let bill = 250;
let tipPercent = 10;
let people = 4;
let tip = bill * tipPercent / 100;
let total = bill + tip;
let perPerson = total / people;
console.log(`الإجمالي ${total} جنيه وكل واحد يدفع ${perPerson} جنيه`);
// غيّر الأرقام وشوف الجملة بتتحدث لوحدها
