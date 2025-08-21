const textInput = document.getElementById('text-input');
const qrContainer = document.getElementById('qr');
const downloadBtn = document.getElementById('download-btn');
const resetBtn = document.getElementById('reset-btn');

let currentQRCodeDataUrl = '';

function generateQR(text) {
  if (!text) {
    qrContainer.innerHTML = '';
    downloadBtn.disabled = true;
    return;
  }
  QRCode.toDataURL(text, { width: 200, margin: 2 }, function (err, url) {
    if (err) return console.error(err);
    currentQRCodeDataUrl = url;
    qrContainer.innerHTML = `<img src="${url}" alt="QR Code" />`;
    downloadBtn.disabled = false;
  });
}

textInput.addEventListener('input', () => {
  generateQR(textInput.value.trim());
});

downloadBtn.addEventListener('click', () => {
  if (!currentQRCodeDataUrl) return;
  const a = document.createElement('a');
  a.href = currentQRCodeDataUrl;
  a.download = 'QRCode.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});

resetBtn.addEventListener('click', () => {
  textInput.value = '';
  qrContainer.innerHTML = '';
  currentQRCodeDataUrl = '';
  downloadBtn.disabled = true;
});
