const form = document.getElementById("feedback-form");
const status = document.getElementById("form-status");
const submit = form.querySelector('button[type="submit"]');
const endpoint = form.getAttribute("action");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!endpoint || submit.disabled) {
    return;
  }

  const fields = new FormData(form);
  submit.disabled = true;
  status.dataset.state = "pending";
  status.textContent = "Отправляем сообщение…";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fields,
      signal: AbortSignal.timeout(15000)
    });
    const result = await response.json();

    if (!response.ok || result.success !== true) {
      throw new Error("Form.taxi did not accept the submission");
    }

    form.reset();
    status.dataset.state = "success";
    status.textContent = "Сообщение отправлено. Спасибо!";
  } catch {
    status.dataset.state = "error";
    status.textContent = "Не удалось подтвердить отправку. Данные в форме сохранены. Попробуйте ещё раз.";
  } finally {
    submit.disabled = false;
  }
});

submit.disabled = !endpoint;
