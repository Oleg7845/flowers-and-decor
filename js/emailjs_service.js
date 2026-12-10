const contactForm = document.getElementById('contact-form');
const statusEl = document.getElementById('contact-status');
let statusTimer = null;

function showFormStatus(text, type, delayMs = 7000) {
  if (!statusEl) return;

  if (statusTimer) {
    clearTimeout(statusTimer);
    statusTimer = null;
  }

  statusEl.textContent = text;
  statusEl.className = `contact__status contact__status--${type}`;
  statusEl.hidden = false;

  statusTimer = setTimeout(function () {
    statusEl.textContent = '';
    statusEl.className = 'contact__status';
    statusEl.hidden = true;
    statusTimer = null;
  }, delayMs);
}

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    sendEmail();
  });
}

function sendEmail() {
  const submitBtn = contactForm.querySelector('.contact__submit');
  const lang = document.documentElement.lang || 'en';

  const messages = {
    en: {
      sending: 'Sending...',
      success: 'Message sent! Thank you.',
      error: 'Failed to send message. Please try again later.'
    },
    fr: {
      sending: 'Envoi...',
      success: 'Message envoyé ! Merci.',
      error: 'Échec de l’envoi. Veuillez réessayer plus tard.'
    },
    de: {
      sending: 'Wird gesendet...',
      success: 'Nachricht gesendet! Vielen Dank.',
      error: 'Senden fehlgeschlagen. Bitte versuchen Sie es später erneut.'
    },
    uk: {
      sending: 'Надсилання...',
      success: 'Повідомлення надіслано! Дякуємо.',
      error: 'Не вдалося надіслати повідомлення. Спробуйте пізніше.'
    },
    ru: {
      sending: 'Отправка...',
      success: 'Сообщение отправлено! Спасибо.',
      error: 'Не удалось отправить сообщение. Попробуйте позже.'
    }
  };

  const t = messages[lang] || messages.en;
  const originalBtnText = submitBtn.textContent;

  const params = {
    name: document.getElementById('cf-name').value.trim(),
    email: document.getElementById('cf-email').value.trim(),
    message: document.getElementById('cf-message').value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = t.sending;

  emailjs.send('service_km4i1gj', 'template_epmq6zk', params)
    .then(function () {
      contactForm.reset();
      showFormStatus(t.success, 'success', 5000);
    })
    .catch(function (error) {
      console.error('EmailJS error:', error);
      showFormStatus(t.error, 'error', 5000);
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    });
}