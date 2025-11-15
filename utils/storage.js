import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'hasCompletedOnboarding';

export const markOnboardingComplete = () =>
  AsyncStorage.setItem(ONBOARDING_KEY, 'true');

export const hasCompletedOnboarding = async () => {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY);
  return value === 'true';
};