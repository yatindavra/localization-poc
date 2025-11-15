// app/index.jsx
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>{t('home.welcome')}</Text>
      <Text style={styles.desc}>{t('home.description')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  welcome: { fontSize: 32, fontWeight: '700', color: '#333' },
  desc: { fontSize: 18, marginTop: 12, color: '#666', textAlign: 'center' },
});