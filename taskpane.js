document.getElementById('send').addEventListener('click', async () => {
  const notes = document.getElementById('notes').value.trim();
  const task = document.getElementById('task').value;
  const status = document.getElementById('status');

  if (!notes) {
    status.textContent = 'Plak eerst je leerstof in het tekstvak.';
    return;
  }

  const prompt = task + '\\n\\nLEERSTOF:\\n' + notes +
    '\\n\\nAntwoord in duidelijk, correct Nederlands en stem het niveau af op een leerling in het middelbaar onderwijs.';

  try {
    await navigator.clipboard.writeText(prompt);
    window.open('https://chatgpt.com/', '_blank', 'noopener');
    status.textContent = 'De opdracht is gekopieerd. Plak ze in ChatGPT met Ctrl+V.';
  } catch (e) {
    status.textContent = 'Kopiëren lukte niet automatisch. Selecteer de tekst en kopieer ze handmatig.';
  }
});
