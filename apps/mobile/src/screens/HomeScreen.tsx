import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageToggle } from '../components/LanguageToggle';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center space-x-2">
              <View className="w-8 h-8 rounded-full bg-blue-600 items-center justify-center">
                <Text className="text-white font-bold text-sm">क</Text>
              </View>
              <Text className="text-xl font-bold text-gray-900 dark:text-white">
                कायदा पंडित
              </Text>
            </View>
            <View className="flex-row items-center space-x-2">
              <LanguageToggle />
              <ThemeToggle />
            </View>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Hero Section */}
        <View className="px-4 py-12">
          <Text className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-4">
            {t('HomePage.title')}
          </Text>
          <Text className="text-lg text-gray-600 dark:text-gray-300 text-center mb-8">
            {t('HomePage.subtitle')}
          </Text>
          
          <View className="flex-row space-x-4 justify-center mb-12">
            <Button variant="primary" size="lg">
              {t('HomePage.getStarted')}
            </Button>
            <Button variant="outline" size="lg">
              {t('HomePage.learnMore')}
            </Button>
          </View>

          {/* Features */}
          <View className="space-y-4">
            <Card>
              <View className="p-6">
                <View className="flex-row items-center space-x-2 mb-2">
                  <Text className="text-2xl">🤖</Text>
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t('HomePage.features.ai.title')}
                  </Text>
                </View>
                <Text className="text-gray-600 dark:text-gray-300">
                  {t('HomePage.features.ai.description')}
                </Text>
              </View>
            </Card>

            <Card>
              <View className="p-6">
                <View className="flex-row items-center space-x-2 mb-2">
                  <Text className="text-2xl">🌐</Text>
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t('HomePage.features.multilingual.title')}
                  </Text>
                </View>
                <Text className="text-gray-600 dark:text-gray-300">
                  {t('HomePage.features.multilingual.description')}
                </Text>
              </View>
            </Card>

            <Card>
              <View className="p-6">
                <View className="flex-row items-center space-x-2 mb-2">
                  <Text className="text-2xl">⚖️</Text>
                  <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t('HomePage.features.legal.title')}
                  </Text>
                </View>
                <Text className="text-gray-600 dark:text-gray-300">
                  {t('HomePage.features.legal.description')}
                </Text>
              </View>
            </Card>
          </View>

          {/* CTA Section */}
          <View className="bg-white dark:bg-gray-800 rounded-lg p-6 mt-8 shadow-lg">
            <Text className="text-xl font-bold text-gray-900 dark:text-white text-center mb-4">
              {t('HomePage.cta.title')}
            </Text>
            <Text className="text-gray-600 dark:text-gray-300 text-center mb-6">
              {t('HomePage.cta.description')}
            </Text>
            <Button variant="primary" size="lg" className="w-full">
              {t('HomePage.cta.button')}
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
