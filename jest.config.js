
export default {
  testEnvironment: 'node',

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

  coverageDirectory: 'coverage',

  coverageReporters: [
    'text',
    'lcov',
    'html'
  ]
}
