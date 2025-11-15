import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Dimensions,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Button, Card, RadioButton } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import { changeAppLanguage } from '../i18n';
import { markOnboardingComplete } from '../utils/storage';

const { width, height } = Dimensions.get('window');

const slides = [
  { key: 'welcome', hasLangPicker: false },
  { key: 'language', hasLangPicker: true },
  { key: 'final', hasLangPicker: false },
];

const languages = [
  { label: 'English', value: 'en' },
  { label: 'हिन्दी', value: 'hi' },
];

export default function OnboardingScreen({ navigation }) {
  const { t } = useTranslation();
  const [lang, setLang] = useState('en');
  const [swiperIndex, setSwiperIndex] = useState(0);

  const finishOnboarding = async () => {
    await changeAppLanguage(lang);
    await markOnboardingComplete();
    navigation.replace('Main'); // assumes a stack named "Main"
  };

  return (
    <SafeAreaView style={styles.container}>
      <Swiper
        index={swiperIndex}
        onIndexChanged={setSwiperIndex}
        loop={false}
        showsButtons={false}
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
      >
        {slides.map((slide) => (
          <View key={slide.key} style={styles.slide}>
            <Card style={styles.card}>
              <Card.Content>
                <Text style={styles.title}>
                  {t(`onboarding.title${slide.key === 'welcome' ? '1' : slide.key === 'language' ? '2' : '3'}`)}
                </Text>
                <Text style={styles.desc}>
                  {t(`onboarding.desc${slide.key === 'welcome' ? '1' : slide.key === 'language' ? '2' : '3'}`)}
                </Text>

                {/* Language Picker – only on slide 2 */}
                {slide.hasLangPicker && (
                  <View style={styles.langContainer}>
                    <RadioButton.Group onValueChange={setLang} value={lang}>
                      {languages.map((l) => (
                        <View key={l.value} style={styles.radioRow}>
                          <RadioButton value={l.value} />
                          <Text style={styles.radioLabel}>{l.label}</Text>
                        </View>
                      ))}
                    </RadioButton.Group>
                  </View>
                )}
              </Card.Content>
            </Card>

            {/* Navigation Buttons */}
            <View style={styles.buttonRow}>
              {swiperIndex > 0 && (
                <Button mode="outlined" onPress={() => swiperIndex > 0 && setSwiperIndex(swiperIndex - 1)}>
                  {t('common.back')}
                </Button>
              )}
              {swiperIndex < slides.length - 1 ? (
                <Button
                  mode="contained"
                  onPress={() => setSwiperIndex(swiperIndex + 1)}
                  style={styles.nextBtn}
                >
                  {t('common.next')}
                </Button>
              ) : (
                <Button mode="contained" onPress={finishOnboarding} style={styles.nextBtn}>
                  {t('onboarding.finish')}
                </Button>
              )}
            </View>

            {/* Skip (only on first two slides) */}
            {swiperIndex < slides.length - 1 && (
              <TouchableOpacity onPress={finishOnboarding} style={styles.skip}>
                <Text style={styles.skipText}>{t('onboarding.skip')}</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </Swiper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  slide: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  card: { width: width * 0.9, padding: 20, elevation: 4 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  desc: { fontSize: 16, textAlign: 'center', color: '#555', marginBottom: 20 },
  langContainer: { marginTop: 20 },
  radioRow: { flexDirection: 'row', alignItems: 'center' },
  radioLabel: { marginLeft: 8, fontSize: 16 },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.9,
    marginTop: 30,
  },
  nextBtn: { minWidth: 100 },
  skip: { marginTop: 20 },
  skipText: { color: '#6200ee', textDecorationLine: 'underline' },
  dot: { backgroundColor: 'rgba(0,0,0,.2)', width: 8, height: 8, borderRadius: 4, margin: 3 },
  activeDot: { backgroundColor: '#6200ee', width: 10, height: 10, borderRadius: 5, margin: 3 },
});