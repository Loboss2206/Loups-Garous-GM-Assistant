import en from './locales/en.json';
import fr from './locales/fr.json';
import { ReactNode, createContext, useContext, useState } from 'react';

type Translations = typeof fr;

const languages: Record<string, Translations> = { fr, en };

interface TextContextType {
  textes: Translations;
  switchLang: (newLang: keyof typeof languages) => void;
  lang: keyof typeof languages;
}

const TextContext = createContext<TextContextType | undefined>(undefined);

export const useTextes = () => {
  const context = useContext(TextContext);
  if (!context) {
    throw new Error('useTextes must be used inside <TextProvider>');
  }
  return context;
};

interface TextProviderProps {
  children: ReactNode;
}

export const TextProvider = ({ children }: TextProviderProps) => {
  const [lang, setLang] = useState<keyof typeof languages>(() => {
    const saved = localStorage.getItem('app_lang');
    if (saved && languages[saved]) return saved as keyof typeof languages;

    return 'fr';
  });

  const switchLang = (newLang: keyof typeof languages) => {
    if (languages[newLang]) {
      setLang(newLang);
      localStorage.setItem('app_lang', newLang);
    }
  };

  const textes = languages[lang];

  return (
    <TextContext.Provider value={{ textes, switchLang, lang }}>
      {children}
    </TextContext.Provider>
  );
};