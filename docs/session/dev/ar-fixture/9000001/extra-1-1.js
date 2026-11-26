/* The extra quiz of the Arabic test lecture (see lecture-1-1.js here). Local tests only. */
window.EXTRA = {
  code: "1.1",
  rounds: [
    { type: "choice", name: "إحماء", level: "سهل", intro: "اختر الإجابة الصحيحة.", draw: 3, items: [
      { q: "ما اتجاه النص العربي؟", options: ["من اليمين إلى اليسار", "من اليسار إلى اليمين"], answer: 0, why: "من اليمين إلى اليسار.", topic: "فحص" },
      { q: "هل تتصل الحروف العربية؟", options: ["نعم", "لا"], answer: 0, why: "نعم.", topic: "فحص" },
      { q: "ما اسم المحاضرة؟", options: ["محاضرة تجريبية", "محاضرة أخرى"], answer: 0, why: "محاضرة تجريبية.", topic: "فحص" }
    ] },
    { type: "sort", name: "ترتيب", level: "متوسط", intro: "ضع كل كلمة في مجموعتها.", groups: ["المجموعة الأولى", "المجموعة الثانية"], items: [
      { t: "كلمة أولى", g: 0, why: "الأولى." }, { t: "كلمة ثانية", g: 1, why: "الثانية." }, { t: "كلمة ثالثة", g: 0, why: "الأولى." }
    ] }
  ]
};
