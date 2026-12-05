export function say(text, onError = () => {}, lang = "en-US") {
  onError("");
  if (!("speechSynthesis" in window)) {
    onError("Audio is unavailable. Read the sentence together.");
    return;
  }
  window.speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = lang;
  const match = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (match) voice.voice = match;
  else if (!lang.startsWith("en"))
    onError("This device has no Bangla voice installed. Read it together with your parent.");
  voice.rate = 0.8;
  voice.onerror = (e) => {
    if (!["canceled", "interrupted"].includes(e.error))
      onError("Audio could not play. Read the sentence together.");
  };
  window.speechSynthesis.speak(voice);
}
export function stopSpeaking() {
  window.speechSynthesis?.cancel();
}
