let submit = document.getElementById("submit");
let gender = document.getElementById("gender");
let city = document.getElementById("city");
let salary = document.getElementById("salary");
let result = document.getElementById("result");

submit.addEventListener("click", function (e) {
  e.preventDefault();

  result.classList.remove("opacity-0");
  result.classList.add("opacity-100");

  let gen = gender.value.toLowerCase();
  let sal = salary.value;
  let area = city.value.toLowerCase();

  if (gen == "male") {
    if (area == "dhaka") {
      if (sal >= 100000) {
        result.innerText = "Congratulations!";
        result.style.color = "#00b894";
      } else {
        result.innerText = "Your salary should be more than 1 Lakh";
        result.style.color = "#d63031";
      }
    } else {
      result.innerText = "We are looking for Dhakaiya boy";
      result.style.color = "#d63031";
    }
  } else {
    result.innerText = "We are looking for male candidate";
    result.style.color = "#d63031";
  }
});
