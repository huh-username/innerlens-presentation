const sampleAnswers = [
  'I listen carefully, but I sometimes agree before I have thought things through.',
  'I want to be helpful and fair to other people.',
  'I would like to understand why I say yes when I already feel busy.'
];
const sampleTranscript = 'In a meeting today, someone asked me to take on another project. I said I can take it on, though this week is quite full. Afterwards I wondered why I agreed so quickly. I wanted to help, but I also needed more time to think.';
let simulatedRecording = false;

post = async (path, data) => {
  await new Promise(resolve => setTimeout(resolve, 450));
  if (path === 'baseline-reflection') {
    return {reflection: `From what you have told me, you value ${data.answers[1].toLowerCase()} You describe yourself as ${data.answers[0].toLowerCase()} You would like to understand ${data.answers[2].toLowerCase()} Does that feel like a fair starting point?`};
  }
  if (path === 'analyse') {
    const transcript = data.transcript.trim();
    const sentence = transcript.split(/[.!?]/).map(part => part.trim()).find(part => part.length > 24) || transcript.slice(0, 100);
    return {summary: 'Here is one moment from your entry to reflect on.', insights: [{
      id: 'sample-1',
      observation: 'You described a moment you wanted to understand better.',
      quote: sentence,
      possible_meaning: 'This may be a useful moment to revisit what mattered to you at the time.',
      alternative: 'The circumstances may have shaped your response.'
    }]};
  }
  return {saved: true, choice: data.choice};
};

startRecording = async kind => {
  simulatedRecording = true;
  recorder = {};
  recordingKind = kind;
  const button = kind === 'baseline' ? $('record-answer') : $('record-session');
  button.classList.add('recording');
  button.setAttribute('aria-label', 'Stop simulated recording');
  if (kind === 'baseline') $('recording-status').textContent = 'Simulating recording · tap to stop';
  else {
    $('session-status').textContent = 'Simulating recording · tap to stop';
    $('wave').classList.add('active');
  }
};

stopRecording = async () => {
  const kind = recordingKind;
  simulatedRecording = false;
  recorder = null;
  recordingKind = null;
  const button = kind === 'baseline' ? $('record-answer') : $('record-session');
  button.classList.remove('recording');
  button.setAttribute('aria-label', 'Start simulated recording');
  if (kind === 'baseline') {
    $('answer-text').value = sampleAnswers[questionIndex];
    $('answer-state').textContent = 'Sample answer · edit freely';
    $('recording-status').textContent = 'Sample answer ready';
  } else {
    $('wave').classList.remove('active');
    $('session-transcript').value = sampleTranscript;
    $('transcript-box').classList.remove('hidden');
    $('analyse').classList.remove('hidden');
    $('session-status').textContent = 'Sample transcript ready';
  }
};

playback = (button, content) => {
  if (!('speechSynthesis' in window)) { toast('Voice playback is unavailable in this browser.'); return; }
  if (activeSpeechButton === button && window.speechSynthesis.speaking) {
    if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); speechLabel(button, 'Ⅱ', 'Pause'); }
    else { window.speechSynthesis.pause(); speechLabel(button, '▶', 'Resume'); }
    return;
  }
  stopSpeech();
  browserSpeech(button, content);
};
