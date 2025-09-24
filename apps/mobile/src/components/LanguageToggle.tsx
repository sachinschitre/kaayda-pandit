import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Globe } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <TouchableOpacity
      onPress={toggleLanguage}
      className="flex-row items-center space-x-2 px-3 py-2 rounded-md"
    >
      <Globe className="w-4 h-4 text-gray-600 dark:text-gray-300" />
      <Text className="text-sm font-medium text-gray-600 dark:text-gray-300">
        {i18n.language === 'en' ? 'हिंदी' : 'English'}
      </Text>
    </TouchableOpacity>
  );
}
