/**
 * The voice of the product. Every native-script line here is written in its own
 * language — not transliterated into English — so the site reads as Indian
 * first. English glosses sit underneath at 60% scale for visitors who need them.
 */

export type LanguageEntry = {
  id: string;
  label: string;
  native: string;
  person: string;
  personEn: string;
  companion: string;
  companionEn: string;
};

export const LANGUAGES: LanguageEntry[] = [
  {
    id: "kn",
    label: "Kannada",
    native: "ಕನ್ನಡ",
    person: "ನಾಳೆ ನನಗೆ ಏನು ಕೆಲಸ ಇದೆ?",
    personEn: "What do I have to do tomorrow?",
    companion: "ನಾಳೆ ಬೆಳಿಗ್ಗೆ 10 ಗಂಟೆಗೆ ನಿಮ್ಮ ವೈದ್ಯರ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಇದೆ.",
    companionEn: "You have a doctor's appointment tomorrow at 10 AM.",
  },
  {
    id: "hi",
    label: "Hindi",
    native: "हिन्दी",
    person: "कल मुझे क्या करना है?",
    personEn: "What do I have to do tomorrow?",
    companion: "कल सुबह 10 बजे आपका डॉक्टर से अपॉइंटमेंट है।",
    companionEn: "You have a doctor's appointment tomorrow at 10 AM.",
  },
  {
    id: "ta",
    label: "Tamil",
    native: "தமிழ்",
    person: "நாளைக்கு நான் என்ன செய்ய வேண்டும்?",
    personEn: "What should I do tomorrow?",
    companion: "நாளை காலை 10 மணிக்கு உங்கள் மருத்துவர் சந்திப்பு உள்ளது.",
    companionEn: "You have a doctor's appointment tomorrow at 10 AM.",
  },
  {
    id: "te",
    label: "Telugu",
    native: "తెలుగు",
    person: "రేపు నేను ఏమి చేయాలి?",
    personEn: "What should I do tomorrow?",
    companion: "రేపు ఉదయం 10 గంటలకు మీ డాక్టర్ అపాయింట్‌మెంట్ ఉంది.",
    companionEn: "You have a doctor's appointment tomorrow at 10 AM.",
  },
  {
    id: "ml",
    label: "Malayalam",
    native: "മലയാളം",
    person: "നാളെ ഞാൻ എന്ത് ചെയ്യണം?",
    personEn: "What should I do tomorrow?",
    companion:
      "നാളെ രാവിലെ 10 മണിക്ക് നിങ്ങളുടെ ഡോക്ടറുടെ അപ്പോയിന്റ്മെന്റ് ഉണ്ട്.",
    companionEn: "You have a doctor's appointment tomorrow at 10 AM.",
  },
  {
    id: "en",
    label: "English",
    native: "English",
    person: "What do I have to do tomorrow?",
    personEn: "",
    companion: "You have a doctor's appointment tomorrow at 10 AM.",
    companionEn: "",
  },
];

export const MEMORY: { label: string; value: string; meta: string }[] = [
  { label: "Family", value: "Priya · daughter", meta: "Mumbai" },
  { label: "Favourite", value: "Morning walk in the park", meta: "7 AM" },
  { label: "Appointment", value: "Dr. Sharma · cardiology", meta: "11:00 AM" },
  { label: "Preference", value: "Calls before 10 AM", meta: "Learned" },
  { label: "Conversation", value: "“Call Priya tomorrow”", meta: "Yesterday" },
  { label: "Commitment", value: "Call Priya", meta: "Today · 6 PM" },
];

export const REMINDERS: {
  kind: string;
  text: string;
  meta: string;
  trigger: "appointment" | "family" | "routine" | "task" | "place";
}[] = [
  { kind: "Appointment", text: "Dr. Sharma · 11:00 AM", meta: "Today", trigger: "appointment" },
  { kind: "Family call", text: "Priya · 6:00 PM", meta: "Today", trigger: "family" },
  { kind: "Daily", text: "Morning walk", meta: "7:00 AM", trigger: "routine" },
  { kind: "Task", text: "Take your glasses", meta: "Before leaving", trigger: "task" },
  { kind: "Location", text: "Medicine · when you reach home", meta: "Arrival", trigger: "place" },
];

export const SCENE_NAMES = [
  "Reveal",
  "Voice",
  "People",
  "The hand-off",
  "Memory",
  "Wayfinding",
  "Reminders",
  "Language",
  "Closer",
];
