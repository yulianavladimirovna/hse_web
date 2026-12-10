const form = document.getElementById("feedback-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Поля заполнены корректно. Сообщение осталось в учебной форме.";
});

form.querySelector('[type="submit"]').disabled = false;
