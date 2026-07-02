// ===============================
// SELECT ELEMENTS
// ===============================

const marksInput = document.querySelector("#marks");

const calculateBtn = document.querySelector("#calculateBtn");

const grade = document.querySelector("#grade");

const status = document.querySelector("#status");

const performance = document.querySelector("#performance");

const progress = document.querySelector("#progress");

const percentage = document.querySelector("#percentage");

// ===============================
// CALCULATE FUNCTION
// ===============================

function calculateGrade() {

    let marks = Number(marksInput.value);

    // Input Validation

    if (marksInput.value === "") {

        alert("Please enter your marks.");

        marksInput.focus();

        return;

    }

    if (marks < 0 || marks > 100) {

        alert("Marks should be between 0 and 100.");

        marksInput.focus();

        return;

    }

    // Remove Previous Colors

    grade.classList.remove("gradeA");
    grade.classList.remove("gradeB");
    grade.classList.remove("gradeC");
    grade.classList.remove("gradeD");
    grade.classList.remove("pop");

    // Progress Bar

    progress.style.width = marks + "%";

    percentage.textContent = marks + "%";

    // Grade Calculation

    if (marks >= 90) {

        grade.textContent = "A ⭐";

        grade.classList.add("gradeA");

        status.textContent = "✅ PASS";

        performance.textContent = "Excellent Performance! 🌟";

        progress.style.background =
        "linear-gradient(90deg,#22c55e,#4ade80)";

    }

    else if (marks >= 75) {

        grade.textContent = "B 🌟";

        grade.classList.add("gradeB");

        status.textContent = "✅ PASS";

        performance.textContent = "Very Good Performance! 👏";

        progress.style.background =
        "linear-gradient(90deg,#3b82f6,#60a5fa)";

    }

    else if (marks >= 60) {

        grade.textContent = "C 👍";

        grade.classList.add("gradeC");

        status.textContent = "✅ PASS";

        performance.textContent = "Good! Keep Improving 🚀";

        progress.style.background =
        "linear-gradient(90deg,#facc15,#fbbf24)";

    }

    else {

        grade.textContent = "D 📚";

        grade.classList.add("gradeD");

        status.textContent = "❌ FAIL";

        performance.textContent = "Needs Improvement 💪";

        progress.style.background =
        "linear-gradient(90deg,#ef4444,#f87171)";

    }

    // Animation

    grade.classList.add("pop");

    setTimeout(function(){

        grade.classList.remove("pop");

    },400);

}

// ===============================
// BUTTON EVENT
// ===============================

calculateBtn.addEventListener("click", calculateGrade);

// ===============================
// ENTER KEY SUPPORT
// ===============================

marksInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        calculateGrade();

    }

});

// ===============================
// AUTO FOCUS
// ===============================

window.onload = function(){

    marksInput.focus();

};