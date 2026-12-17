const config = window.portfolioContacts || {};
const form = document.querySelector("#feedback");
const email = document.querySelector("#email");
const statusLine = document.querySelector("#feedback-status");
const realEmail = config.email && !config.email.endsWith("@example.org") ? config.email : "";

if (realEmail) {
  const link = document.querySelector("#email-link");
  link.href = "mailto:" + realEmail;
  link.textContent = realEmail;
  document.querySelector("#form-mode").textContent =
    "Форма подготовит черновик в почтовом приложении. Вы отправите его сами.";
}
if (config.phone) {
  const link = document.querySelector("#phone-link");
  link.href = "tel:" + config.phone;
  link.textContent = config.phoneLabel || config.phone;
}
if (realEmail && config.phone) {
  document.querySelector("#contact-label").textContent = "Учебное портфолио";
}
for (const [id, url, label] of [
  ["vk-link", config.vkUrl, "Профиль ВКонтакте"],
  ["telegram-link", config.telegramUrl, "Профиль Telegram"]
]) {
  if (url) {
    const link = document.getElementById(id);
    link.href = url;
    link.setAttribute("aria-label", label);
  }
}
if (config.photo) {
  const photo = document.querySelector("#workspace-photo");
  photo.src = config.photo;
  photo.alt = config.photoAlt || "Авторская фотография рабочего места";
  document.querySelector("#workspace-caption").textContent = photo.alt;
}
email.addEventListener("input", () => email.setCustomValidity(""));
form.addEventListener("input", () => { statusLine.textContent = ""; });
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!email.value.includes("@")) {
    email.setCustomValidity("В адресе должен быть символ @.");
    email.reportValidity();
    return;
  }
  const name = form.elements.namedItem("name").value.trim();
  const message = form.elements.namedItem("message").value.trim();
  if (!name || !message) {
    statusLine.textContent = "Укажите имя и напишите сообщение, не только пробелы.";
    return;
  }
  if (!realEmail) {
    statusLine.textContent = "Поля заполнены корректно. Учебная форма ничего не отправила.";
    return;
  }
  const subject = encodeURIComponent("Сообщение с сайта-портфолио");
  const body = encodeURIComponent("Имя: " + name + "\nEmail: " + email.value + "\n\n" + message);
  statusLine.textContent = "Проверьте черновик в почтовом приложении. Письмо ещё не отправлено.";
  window.location.href = "mailto:" + realEmail + "?subject=" + subject + "&body=" + body;
});

form.querySelector("button[type=submit]").disabled = false;
