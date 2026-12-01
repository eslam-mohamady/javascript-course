// src/main.js — امسح كود الصفحة الترحيبية واكتب حاجتك
// الأول نزل المكتبة في المشروع ده:  npm install date-fns
import { format } from "date-fns";

document.querySelector("#app").innerHTML =
  `<h1>النهارده ${format(new Date(), "yyyy-MM-dd")}</h1>`;

// احفظ: المتصفح بيتحدث في نفس اللحظة من غير refresh
// الميزة دي اسمها HMR = استبدال ساخن
// وهي نفسها اللي هتعيش معاها في React
