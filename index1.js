const form = document.getElementById("meal-form");
const mealNameInput = document.getElementById("meal-name");
const mealCaloriesInput = document.getElementById("meal-calories");
const mealList = document.getElementById("meal-list");
const totalCaloriesEl = document.getElementById("total-calories");

let totalCalories = 0;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const mealName = mealNameInput.value.trim();
    const mealCalories = parseInt(mealCaloriesInput.value);

    if (!mealName || isNaN(mealCalories)) return;

    const li = document.createElement("li");
    li.innerHTML = `
        ${mealName} - ${mealCalories} cal
    <button onclick="removeMeal(this, ${mealCalories})">Remove</button>
    `;

    mealList.appendChild(li);
    totalCalories += mealCalories;
    updateCalories();

    mealNameInput.value = "";
    mealCaloriesInput.value = "";
});

function removeMeal(button, calories) {
    button.parentElement.remove();
    totalCalories -= calories;
    updateCalories();
}

function updateCalories() {
    totalCaloriesEl.textContent = totalCalories;
}
