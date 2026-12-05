const callLink = document.querySelector('.actions a[href^="tel:"]');
const copyButton = document.querySelector('.copy-phone');
const status = document.querySelector('.copy-status');
const phone = callLink.textContent.replace(/[^0-9]/g, '');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(phone);
    status.textContent = `Đã sao chép ${phone}.`;
  } catch {
    status.textContent = `Bạn có thể sao chép thủ công số ${phone}.`;
  }
});
