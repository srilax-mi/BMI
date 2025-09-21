function calculateBMI() {
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const result = document.getElementById("result");

  if (age === "" || weight === "" || height === "" || age <= 0 || weight <= 0 || height <= 0) {
    result.innerHTML = "⚠️ Please enter valid values for all fields.";
    result.style.background = "#ffe5e5";
    result.style.color = "red";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#ff9800";
  } else if (bmi < 24.9) {
    category = "Normal weight";
    color = "#4caf50";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "#ff5722";
  } else {
    category = "Obese";
    color = "#f44336";
  }

  result.innerHTML = `👤 Age: <strong>${age}</strong><br>
                      ⚖️ Your BMI is <strong>${bmi}</strong><br>
                      📊 Category: <strong>${category}</strong>`;
  result.style.background = "#f0f8ff";
  result.style.color = color;
}

function resetForm() {
  document.getElementById("age").value = "";
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("result").innerHTML = "";
}
