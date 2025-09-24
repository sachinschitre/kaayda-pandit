import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import { useTheme } from '../providers/ThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      className="w-9 h-9 items-center justify-center rounded-md"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-gray-600 dark:text-gray-300" />
      ) : (
        <Moon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
      )}
    </TouchableOpacity>
  );
}
