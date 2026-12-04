
export default {
  testEnvironment: 'node',
  collectCoverage: true,

  testMatch: [
    '**/tests/**/*.test.js'
  ],

  collectCoverageFrom: [
    'src/add.js',
    'src/countBy.js',
    'src/defaultTo.js',
    'src/eq.js',
    'src/filter.js',
    'src/get.js',
    'src/isEmpty.js',
    'src/reduce.js',
    'src/slice.js',
    'src/words.js'
  ],

  projects: [
    {
      displayName: "manual",
      testMatch: ['**/tests/Self-designed/**/*.test.js']
    },
    {
      displayName: "ai",
      testMatch: ['**/tests/AI-assisted/**/*.test.js']
    }
  ],

  transform: {}
}
