import neostandard from 'neostandard'
import globals from 'globals'

export default [
  ...neostandard(),
  {
    files: ['**/*.spec.js', '**/*.test.js'],
    languageOptions: {
      globals: {
        ...globals.jest
      }
    }
  }
]
