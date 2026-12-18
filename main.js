const config = window.portfolioContacts || {};
const form = document.querySelector("#feedback");
const senderEmail = document.querySelector("#email");
const statusLine = document.querySelector("#feedback-status");
const submitButton = form.querySelector('button[type="submit"]');
const recipientEmail = config.email && !config.email.endsWith("@example.org") ? config.email : "";

if (recipientEmail) {
  const link = document.querySelector("#email-link");
  link.href = "mailto:" + recipientEmail;
  link.textContent = recipientEmail;
  document.querySelector("#form-mode").textContent =
    "Сообщение из формы будет отправлено на электронную почту.";
}

if (config.phone) {
  const link = document.querySelector("#phone-link");
  link.href = "tel:" + config.phone;
  link.textContent = config.phoneLabel || config.phone;
}

if (recipientEmail && config.phone) {
  document.querySelector("#contact-label").textContent = "Контактная информация";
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

// FormSubmit получает обычный POST-запрос от HTML-формы.
// При первой отправке сервис покажет страницу активации адреса.
if (recipientEmail) {
  form.action = "https://formsubmit.co/" + encodeURIComponent(recipientEmail);
  form.method = "POST";
  submitButton.disabled = false;
  submitButton.textContent = "Отправить сообщение";
} else {
  submitButton.disabled = true;
  statusLine.textContent = "Адрес получателя пока не настроен.";
}
