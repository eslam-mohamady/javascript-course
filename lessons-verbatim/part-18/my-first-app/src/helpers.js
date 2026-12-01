// src/helpers.js — ملف جديد
export function shout(text) {
  return text.toUpperCase() + "!";
}

// وفي main.js استوردها (من غير امتداد .js — Vite بيفهم):
//   import { shout } from "./helpers";
//   shout("hello vite")  //  "HELLO VITE!"
// زي جزء الـ modules بالظبط بس من غير هم المتصفح
