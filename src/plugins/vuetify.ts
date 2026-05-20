/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#D32F2F',
          accent: '#FF5252',
          secondary: '#BDBDBD',
          info: '#42A5F5',
          warning: '#FFA000',
          error: '#FF1744',
          success: '#69F0AE',
        },
      },
    },
  },
})
