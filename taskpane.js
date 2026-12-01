
document.getElementById('send').addEventListener('click', async () => {
  const notes = document.getElementById('notes').value.trim();
  const task = document.getElementById('task').value;
  const status = document.getElementById('status');

  if (!notes) {
    status.textContent = 'Plak eerst je leerstof in het tekstvak.';
    return;
  }

  const prompt = task + '\n\nLEERSTOF:\n' + notes +
    '\n\nAntwoord in duidelijk, correct Nederlands en stem het niveau af op een leerling in het middelbaar onderwijs.';

  // Open ChatGPT onmiddellijk om popupblokkering te vermijden.
  const chatTab = window.open('https://chatgpt.com/', '_blank');

  let copied = false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(prompt);
      copied = true;
    }
  } catch (e) {
    copied = false;
  }

  // Alternatieve kopieermethode.
  if (!copied) {
    try {
      const temp = document.createElement('textarea');
      temp.value = prompt;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      copied = document.execCommand('copy');
      document.body.removeChild(temp);
    } catch (e) {
      copied = false;
    }
  }

  if (!chatTab) {
    status.textContent = 'Je browser blokkeerde het nieuwe tabblad. Open ChatGPT zelf en probeer opnieuw.';
    return;
  }

  try {
    chatTab.opener = null;
  } catch (e) {}

  status.textContent = copied
    ? 'Gelukt! ChatGPT is geopend. Plak je opdracht met Ctrl+V.'
    : 'ChatGPT is geopend, maar automatisch kopiëren werd geblokkeerd.';
});
