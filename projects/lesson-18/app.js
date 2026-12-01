// lesson-18/app.js — نستخدم أول مكتبة
import { format } from "date-fns";

let today = new Date();
console.log(format(today, "yyyy-MM-dd"));

// عشان node يفهم import ضيف في package.json:
//   "type": "module"
// وبعدين من الترمينال:  node app.js
// النتيجة: 2026-11-30 — التاريخ اتطبع منسق
