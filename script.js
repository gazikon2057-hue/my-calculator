
// تغییر تم روشن و تاریک

const themeBtn = document.getElementById("themeBtn");

// بازیابی تم ذخیره شده
let savedTheme = localStorage.getItem("calculatorTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
} else {
    themeBtn.textContent = "🌙";
}

// تغییر تم با کلیک
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
        localStorage.setItem("calculatorTheme", "dark");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("calculatorTheme", "light");
    }

});
