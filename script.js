const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function fill(dateOfBirthMonth, dateOfBirthDay) {
  const month = document.getElementById(dateOfBirthMonth);
  const day = document.getElementById(dateOfBirthDay);

  months.forEach(
    (monthName, i) =>
      (month.innerHTML += `<option value="${i}">${monthName}</option>`),
  );
  for (let i = 1; i <= 31; i++) {
    day.innerHTML += `<option value="${i}">${i}</option>`;
  }
}

fill("dateOfBirthMonth", "dateOfBirthDay");
fill("targetMonth", "targetDay");

// calender picker
document.querySelectorAll(".calendar").forEach((icon) => {
  icon.addEventListener("click", () => {
    const type = icon.dataset.type;
    document.getElementById(type + "Picker").showPicker();
  });
});

function applyPicker(pickerId, prefix) {
  const p = document.getElementById(pickerId);

  p.addEventListener("change", () => {
    const date = new Date(p.value);

    document.getElementById(prefix + "Month").value = date.getMonth();
    document.getElementById(prefix + "Day").value = date.getDate();
    document.getElementById(prefix + "Year").value = date.getFullYear();
  });
}

applyPicker("dobPicker", "dateOfBirth");
applyPicker("targetPicker", "target");

// recent checkbox
document.getElementById("recent").addEventListener("change", (e) => {
  if (e.target.checked) {
    const now = new Date();

    targetMonth.value = now.getMonth();
    targetDay.value = now.getDate();
    targetYear.value = now.getFullYear();
  }
});

// showing age
document.getElementById("btn").addEventListener("click", () => {
  const dob = new Date(
    dateOfBirthYear.value,
    dateOfBirthMonth.value,
    dateOfBirthDay.value,
  );
  const target = new Date(targetYear.value, targetMonth.value, targetDay.value);

  if (target < dob) {
    alert("Invalid date");
    return;
  }

  let years = target.getFullYear() - dob.getFullYear();
  let months = target.getMonth() - dob.getMonth();
  let days = target.getDate() - dob.getDate();

  if (days < 0) {
    months = months - 1;
    const prevMonthDays = new Date(
      target.getFullYear(),
      target.getMonth(),
      0,
    ).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years = years - 1;
    months += 12;
  }

  //Result
  const diffMs = target - dob;

  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingDaysFromWeeks = totalDays % 7;

  const totalMonths = years * 12 + months;

  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalSeconds = Math.floor(diffMs / 1000);
  result.innerHTML = `
    <h2 class="age-title">Age:</h2>
    <p class="result-text">${years} years ${months} months ${days} days</p>
    <p class="result-text">or ${totalMonths} months ${days} days</p>
    <p class="result-text">or ${totalWeeks} weeks ${remainingDaysFromWeeks} days</p>
    <p class="result-text">or ${totalDays.toLocaleString()} days</p>
    <p class="result-text">or ${totalHours.toLocaleString()} hours</p>
    <p class="result-text">or ${totalMinutes.toLocaleString()} minutes</p>
    <p class="result-text">or ${totalSeconds.toLocaleString()} seconds</p>
    
  `;
});
