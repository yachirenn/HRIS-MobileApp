import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { SafeAreaView } from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';

import AppHeader from '../../components/AppHeader';

type LanguageType = 'id';
// | 'en';

export default function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] =
    useState<LanguageType>('id');

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const storedLanguage =
        await AsyncStorage.getItem(
          'language'
        );

      if (storedLanguage) {
        setSelectedLanguage(
          storedLanguage as LanguageType
        );
      }
    } catch (error) {
      console.log(
        'LOAD LANGUAGE ERROR:',
        error
      );
    }
  };

  const handleSelectLanguage =
    async (language: LanguageType) => {
      try {
        setSelectedLanguage(language);

        await AsyncStorage.setItem(
          'language',
          language
        );
      } catch (error) {
        console.log(
          'SAVE LANGUAGE ERROR:',
          error
        );
      }
    };

  const languages = [
    {
      key: 'id',
      title: 'Bahasa Indonesia',
      flag: '🇮🇩',
    },

    // TODO ENGLISH TEMPORARY DISABLED
    /*
    {
      key: 'en',
      title: 'English',
      flag: '🇺🇸',
    },
    */
  ];

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Bahasa" />

      <View style={styles.content}>
        <View style={styles.card}>
          {languages.map(
            (item, index) => {
              const isActive =
                selectedLanguage ===
                item.key;

              return (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.7}
                  style={[
                    styles.item,

                    index !==
                      languages.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor:
                        '#F3F4F6',
                    },
                  ]}
                  onPress={() =>
                    handleSelectLanguage(
                      item.key as LanguageType
                    )
                  }
                >
                  <View
                    style={styles.leftContent}
                  >
                    <Text
                      style={styles.flag}
                    >
                      {item.flag}
                    </Text>

                    <Text
                      style={[
                        styles.languageText,

                        isActive && {
                          color: '#111827',
                          fontWeight: '600',
                        },
                      ]}
                    >
                      {item.title}
                    </Text>
                  </View>

                  {isActive && (
                    <Ionicons
                      name="checkmark"
                      size={22}
                      color="#199E76"
                    />
                  )}
                </TouchableOpacity>
              );
            }
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
  },

  item: {
    height: 64,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 18,
  },

  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flag: {
    fontSize: 18,
    marginRight: 12,
  },

  languageText: {
    fontSize: 15,
    color: '#6B7280',
  },
});