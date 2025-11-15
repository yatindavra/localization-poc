import 'react-i18next'

import fr from './i18n/locales/en.json'

declare module 'react-i18next' {
  // and extend them!
  interface Resources {
    translation: typeof fr
  }
}