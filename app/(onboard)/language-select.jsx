// app/onboarding/language-select.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
];

export default function LanguageSelect() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [selected, setSelected] = useState(i18n.language);

  const handleContinue = async () => {
    await i18n.changeLanguage(selected);
    await AsyncStorage.setItem('onboarding-completed', 'true');
    router.replace('/'); // go to home
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('onboarding.title')}</Text>

      <FlatList
        data={languages}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.item,
              selected === item.code && styles.itemSelected,
            ]}
            onPress={() => setSelected(item.code)}
          >
            <Text style={styles.flag}>{item.flag}</Text>
            <Text style={styles.label}>{item.label}</Text>
            {selected === item.code && <Text style={styles.check}>✓</Text>}
          </TouchableOpacity>
        )}
        style={styles.list}
      />

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>{t('onboarding.continue')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 40, color: '#333' },
  list: { marginBottom: 40 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginVertical: 6,
    backgroundColor: '#f2f2f7',
    borderRadius: 12,
  },
  itemSelected: { backgroundColor: '#007AFF', },
  flag: { fontSize: 28, marginRight: 12 },
  label: { flex: 1, fontSize: 18, color: '#333' },
  check: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});