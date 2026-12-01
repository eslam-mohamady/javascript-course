// lesson-19/app.js — قلب التطبيق: الـ state
let tasks = [];

// كل مهمة object فيه تلات خواص:
//   id: رقم مميز
//   text: النص
//   done: true أو false
// الفلسفة: أي تغيير يحصل الأول في tasks نفسها،
// وبعدين نعيد رسم الشاشة من الـ state
// الداتا هي السيدة، والشاشة خدامة بتاعرضها

// ===== دالة الرسم render: أهم دالة في المشروع =====
let taskList = document.getElementById("taskList");
let counter = document.getElementById("counter");

function render() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    let li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.classList.add("done");
    let del = document.createElement("button");
    del.textContent = "x";
    del.dataset.id = task.id;
    li.append(del);
    taskList.append(li);
  });
  let remaining = tasks.filter(t => !t.done).length;
  counter.textContent = `فاضل ${remaining} مهمة`;
}
// أي حاجة في التطبيق هتخلص بنداء على render

// ===== localStorage: ذاكرة المتصفح =====
// مخزن جوه المتصفح بيحتفظ بالداتا حتى بعد القفل والفتح
// بيخزن نصوص بس، وله أربع أوامر:
//   localStorage.setItem("key", "نص")   — تخزين
//   localStorage.getItem("key")          — قراءة
//   localStorage.removeItem("key")       — مسح
//   localStorage.clear()                 — مسح الكل
// عشان نخزن الـ tasks (array) نستخدم JSON:
//   setItem("tasks", JSON.stringify(tasks))
// ولما نقرأ: JSON.parse على اللي رجع من getItem

// ===== save و load =====
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function load() {
  let stored = localStorage.getItem("tasks");
  if (stored) tasks = JSON.parse(stored);
}

// في أول التطبيق خالص، قبل أي حاجة:
load();
render();
// القاعدة من دلوقتي: أي تغيير في tasks وراه save وبعدين render

// ===== الإضافة =====
let taskForm = document.getElementById("taskForm");
let taskInput = document.getElementById("taskInput");

taskForm.addEventListener("submit", e => {
  e.preventDefault();
  let text = taskInput.value.trim();
  if (!text) return;
  let task = {
    id: Date.now(),
    text: text,
    done: false
  };
  tasks.push(task);
  taskInput.value = "";
  save();
  render();
});
// جرب: ضيف تلات مهام، اعمل refresh — كل حاجة في مكانها

// ===== المسح بـ delegation =====
taskList.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    let id = Number(e.target.dataset.id);
    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
  }
});
// dataset بتوصل لصفات data- على العنصر
// Number لأنها بترجع نص واحنا مخزنينه رقم
// عملنا tasks جديدة بـ filter من غير ما نلمس الأصل = immutability

// ===== الشطب: toggle =====
// أولًا ارجع لـ render وحط على كل li:
//   li.dataset.id = task.id;
// وبعدين في نفس رد الـ delegation ضيف:
//   else {
//     let li = e.target.closest("li");
//     if (!li) return;
//     let id = Number(li.dataset.id);
//     let task = tasks.find(t => t.id === id);
//     if (task) task.done = !task.done;
//     save();
//     render();
//   }
// دوس على مهمة: اتشطبت — دوس تاني: فكت

// ===== الفلاتر =====
let currentFilter = "all";
let filters = document.getElementById("filters");

filters.addEventListener("click", e => {
  let value = e.target.dataset.filter;
  if (value) {
    currentFilter = value;
    render();
  }
});

// وفي render قبل اللفة على tasks ضيف:
//   let visible = tasks;
//   if (currentFilter === "active")
//     visible = tasks.filter(t => !t.done);
//   if (currentFilter === "done")
//     visible = tasks.filter(t => t.done);
// ولف على visible مش tasks
// render دايمًا بترسم من الـ state والفلتر بيختار أنهي جزء

// ===== تلميع أخير: حالة القايمة الفاضية =====
// في render بعد التفضية ضيف:
//   if (visible.length === 0) {
//     let li = document.createElement("li");
//     li.textContent = "مفيش مهام هنا، استريح";
//     taskList.append(li);
//     return;
//   }
// جرب السيناريوهات كلها:
// ضيف، اشطب، امسح، فلتر، اعمل refresh
// إنت عملت تطبيق ويب حقيقي من الصفر
