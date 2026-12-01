// lesson-08/app.js — الجزء 8: map و filter و reduce
// أهم جزء لحد دلوقتي — دول طريقة تفكير وقلب React

// داتا واقعية زي اللي بتيجي من API:
const products = [
  { name: "لابتوب", price: 15000, category: "إلكترونيات" },
  { name: "ماوس", price: 250, category: "إلكترونيات" },
  { name: "كتاب", price: 120, category: "كتب" },
  { name: "كيبورد", price: 800, category: "إلكترونيات" }
];

// ===== المشكلة اللي map بتحلها =====
// عايزين قائمة فيها أسماء المنتجات بس
// الطريقة القديمة بـ for:
let namesOld = [];
for (let p of products) {
  namesOld.push(p.name);
}
// شغالة بس طويلة — map بتعمل ده في سطر
// وترجع قائمة جديدة، والأصل مبيتغيرش أبدًا

// ===== map بالتفصيل =====
let names = products.map(product => product.name);
console.log(names);   // الأسماء بس
let pricesWithTax = products.map(product => product.price * 1.14);
console.log(pricesWithTax);   // الأسعار بعد ضريبة 14%
// map بتاخد عنصر واحد وترجع اللي يتحط مكانه

// ===== filter: الغربال =====
let expensive = products.filter(product => product.price > 100);
console.log(expensive);
// الدالة بترجع true أو false:
// true يعدي — false يترمي
// القائمة الجديدة ممكن تبقى أصغر — والأصل مبيتغيرش

// ===== chaining: filter مع map =====
let result = products
  .filter(product => product.price > 100)
  .map(product => product.name);
console.log(result);   // أسماء الغالي بس
// الأول filter تغربل، وبعدين map تاخد الأسماء
// السطر ده نصف كود React اللي هتكتبه

// ===== find: دور على واحد بس =====
let found = products.find(product => product.name === "لابتوب");
console.log(found);   // الـ object كله
// مفيش حد طابق؟ بترجع undefined
// وأختها findIndex بترجع رقم المكان
// مثالية للدوران بحاجة فريدة زي id

// ===== reduce: العقل المدبر =====
let total = products.reduce((sum, product) => sum + product.price, 0);
console.log(total);
// الدالة بتاخد: الجامع accumulator + العنصر الحالي
// والصفر في الآخر = قيمة بداية الجامع
// القائمة كلها بتطلع في قيمة واحدة

// ===== نمشي reduce بإيدينا =====
// لفة 1: الجامع 0 (قيمة البداية) + سعر أول منتج
// لفة 2: الجامع فيه مجموع اللي فات + سعر تاني منتج
// ... لحد ما تخلص القائمة — آخر قيمة هي اللي بترجع
// نسيت قيمة البداية؟ غلطات مقرفة مع الـ objects
let maxPrice = products.reduce(
  (max, product) => Math.max(max, product.price),
  0
);
console.log(maxPrice);   // أكبر سعر

// ===== some و every و sort =====
console.log(products.some(p => p.price > 1000));   // فيه ولو واحد؟
console.log(products.every(p => p.price > 10));    // كلهم؟
let numbers = [30, 5, 100, 2];
numbers.sort((a, b) => a - b);   // تصاعدي
console.log(numbers);
// من غير دالة المقارنة sort بترتب كنصوص!
// وانتبه: sort بتغير القائمة الأصلية

// ===== immutability: العادة اللي هتنقذك في React =====
let sorted = [...products].sort((a, b) => a.price - b.price);
console.log(sorted.map(p => p.name));
// التلات نقط ... بيفضوا المحتويات في قائمة جديدة
// فالـ sort بيغير النسخة مش الأصل
// القاعدة: متغيرش — انسخ وبعدين غير

// ===== تمرين شامل =====
let electronicsTotal = products
  .filter(product => product.category === "إلكترونيات")
  .reduce((sum, product) => sum + product.price, 0);
console.log(electronicsTotal);
// اقراها: غربل الإلكترونيات، وبعدين جمع أسعارهم
// سطرين عملوا لفة كاملة وحسابات
