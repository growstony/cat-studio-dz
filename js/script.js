document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = this.querySelector('input[type="text"]');
  const email = this.querySelector('input[type="email"]');
  const cat = this.querySelectorAll('input[type="text"]')[1];

  let errors = [];

  if (name.value.length < 2) {
    errors.push("Имя слишком короткое");
  }

  if (!email.value.includes("@")) {
    errors.push("Некорректный email");
  }

  if (cat.value.length < 2) {
    errors.push("Имя котика слишком короткое");
  }

  if (errors.length > 0) {
    alert(errors.join("\\n"));
  } else {
    alert("Заявка отправлена!");
    this.reset();
  }
});