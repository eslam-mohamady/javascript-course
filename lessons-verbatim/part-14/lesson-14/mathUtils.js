// lesson-14/mathUtils.js — أول تصدير
export function add(a, b) {
  return a + b;
}
export const PI = 3.14;

// في index.html: <script src="app.js" type="module">
// في app.js أول سطر:
//   import { add, PI } from "./mathUtils.js";
// لاحظ: الامتداد .js لازم يتكتب
// console.log(add(2, 3));  console.log(PI);
