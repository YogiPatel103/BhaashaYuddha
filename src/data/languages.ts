export interface Language {
  id: string;
  name: string;
  nativeName: string;
  script: string;
  isBridge?: boolean;
}

export const INDIAN_LANGUAGES: Language[] = [
  { id: 'hi', name: 'Hindi', nativeName: 'हिन्दी', script: 'Devanagari' },
  { id: 'bn', name: 'Bengali', nativeName: 'বাংলা', script: 'Bengali' },
  { id: 'te', name: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu' },
  { id: 'mr', name: 'Marathi', nativeName: 'मराठी', script: 'Devanagari' },
  { id: 'ta', name: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil' },
  { id: 'ur', name: 'Urdu', nativeName: 'اردو', script: 'Nastaliq' },
  { id: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', script: 'Gujarati' },
  { id: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', script: 'Kannada' },
  { id: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', script: 'Odia' },
  { id: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', script: 'Malayalam' },
  { id: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi' },
  { id: 'as', name: 'Assamese', nativeName: 'অসমীয়া', script: 'Assamese' },
  { id: 'mai', name: 'Maithili', nativeName: 'मैथिली', script: 'Devanagari' },
  { id: 'sat', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki' },
  { id: 'ks', name: 'Kashmiri', nativeName: 'कॉशुर', script: 'Perso-Arabic' },
  { id: 'ne', name: 'Nepali', nativeName: 'नेपाली', script: 'Devanagari' },
  { id: 'sd', name: 'Sindhi', nativeName: 'سنڌي', script: 'Perso-Arabic' },
  { id: 'kok', name: 'Konkani', nativeName: 'कोंकणी', script: 'Devanagari' },
  { id: 'doi', name: 'Dogri', nativeName: 'डोगरी', script: 'Devanagari' },
  { id: 'mni', name: 'Manipuri', nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ', script: 'Meitei Mayek' },
  { id: 'brx', name: 'Bodo', nativeName: 'बड़ो', script: 'Devanagari' },
  { id: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', script: 'Devanagari' },
  { id: 'en', name: 'English', nativeName: 'English', script: 'Latin', isBridge: true },
];

export const LEARNABLE_LANGUAGES = INDIAN_LANGUAGES.filter((l) => !l.isBridge);

export function getLanguageById(id: string): Language | undefined {
  return INDIAN_LANGUAGES.find((l) => l.id === id);
}
