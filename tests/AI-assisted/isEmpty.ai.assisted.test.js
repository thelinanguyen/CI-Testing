
import isEmpty from '../../src/isEmpty.js'

describe('isEmpty', () => {
  // 1. Null, undefined and primitive values
  describe('null, undefined and primitive values', () => {
    test('IE01: should return true for null', () => {
      expect(isEmpty(null)).toBe(true)
    })

    test('IE02: should return true for undefined', () => {
      expect(isEmpty(undefined)).toBe(true)
    })

    test('IE03: should return true for zero', () => {
      expect(isEmpty(0)).toBe(true)
    })

    test('IE04: should return true for non-zero numbers', () => {
      expect(isEmpty(42)).toBe(true)
    })

    test('IE05: should return true for false', () => {
      expect(isEmpty(false)).toBe(true)
    })

    test('IE06: should return true for true', () => {
      expect(isEmpty(true)).toBe(true)
    })

    test('IE07: should return true for BigInt values', () => {
      expect(isEmpty(10n)).toBe(true)
    })

    test('IE08: should return true for Symbol values', () => {
      expect(isEmpty(Symbol('test'))).toBe(true)
    })
  })

  // 2. Strings
  describe('strings', () => {
    test('IE09: should return true for an empty string', () => {
      expect(isEmpty('')).toBe(true)
    })

    test('IE10: should return false for a non-empty string', () => {
      expect(isEmpty('hello')).toBe(false)
    })

    test('IE11: should return false for a single-character string', () => {
      expect(isEmpty('a')).toBe(false)
    })

    test('IE12: should return false for a whitespace-only string', () => {
      expect(isEmpty('   ')).toBe(false)
    })

    test('IE13: should return false for a string containing a null character', () => {
      expect(isEmpty('\0')).toBe(false)
    })
  })

  // 3. Arrays
  describe('arrays', () => {
    test('IE14: should return true for an empty array', () => {
      expect(isEmpty([])).toBe(true)
    })

    test('IE15: should return false for an array with one element', () => {
      expect(isEmpty([1])).toBe(false)
    })

    test('IE16: should return false for an array with multiple elements', () => {
      expect(isEmpty([1, 2, 3])).toBe(false)
    })

    test('IE17: should return false for an array containing undefined', () => {
      expect(isEmpty([undefined])).toBe(false)
    })

    test('IE18: should return false for a sparse array with positive length', () => {
      expect(isEmpty(new Array(3))).toBe(false)
    })
  })

  // 4. Objects and their properties
  describe('objects and properties', () => {
    test('IE19: should return true for an empty object', () => {
      expect(isEmpty({})).toBe(true)
    })

    test('IE20: should return false for an object with one own property', () => {
      expect(isEmpty({ a: 1 })).toBe(false)
    })

    test('IE21: should return false for an object with multiple properties', () => {
      expect(isEmpty({ a: 1, b: 2 })).toBe(false)
    })

    test('IE22: should return false for an object with an undefined property', () => {
      expect(isEmpty({ a: undefined })).toBe(false)
    })

    test('IE23: should return false for an object with a null property', () => {
      expect(isEmpty({ a: null })).toBe(false)
    })

    test('IE24: should return true for an object with only inherited properties', () => {
      const parent = { a: 1 }
      const child = Object.create(parent)

      expect(isEmpty(child)).toBe(true)
    })

    test('IE25: should return true for an object with only non-enumerable properties', () => {
      const object = {}

      Object.defineProperty(object, 'a', {
        value: 1,
        enumerable: false
      })

      expect(isEmpty(object)).toBe(true)
    })

    test('IE26: should return true for an object with only symbol-keyed properties', () => {
      const symbol = Symbol('a')
      const object = { [symbol]: 1 }

      expect(isEmpty(object)).toBe(true)
    })
  })

  // 5. Maps, Sets and other built-in objects
  describe('special object types', () => {
    test('IE27: should return true for an empty Map', () => {
      expect(isEmpty(new Map())).toBe(true)
    })

    test('IE28: should return false for a Map containing entries', () => {
      expect(isEmpty(new Map([['a', 1]]))).toBe(false)
    })

    test('IE29: should return true for an empty Set', () => {
      expect(isEmpty(new Set())).toBe(true)
    })

    test('IE30: should return false for a Set containing elements', () => {
      expect(isEmpty(new Set([1]))).toBe(false)
    })

    test('IE31: should return true for a Date without custom properties', () => {
      expect(isEmpty(new Date())).toBe(true)
    })

    test('IE32: should return true for a RegExp without custom properties', () => {
      expect(isEmpty(/abc/)).toBe(true)
    })

    test('IE33: should return false for a Date with an own enumerable custom property', () => {
      const date = new Date()
      date.custom = true

      expect(isEmpty(date)).toBe(false)
    })
  })

  // 6. Typed arrays and Node.js Buffers
  describe('typed arrays and buffers', () => {
    test('IE34: should return true for an empty Uint8Array', () => {
      expect(isEmpty(new Uint8Array(0))).toBe(true)
    })

    test('IE35: should return false for a non-empty Uint8Array', () => {
      expect(isEmpty(new Uint8Array([1, 2]))).toBe(false)
    })

    test('IE36: should return true for an empty Int16Array', () => {
      expect(isEmpty(new Int16Array(0))).toBe(true)
    })

    test('IE37: should return true for an empty Buffer', () => {
      expect(isEmpty(Buffer.alloc(0))).toBe(true)
    })

    test('IE38: should return false for a Buffer containing bytes', () => {
      expect(isEmpty(Buffer.from([1, 2]))).toBe(false)
    })
  })

  // 7. Arguments and array-like objects
  describe('arguments and array-like objects', () => {
    function getArguments(...args) {
      return arguments
    }

    test('IE39: should return true for an empty arguments object', () => {
      expect(isEmpty(getArguments())).toBe(true)
    })

    test('IE40: should return false for an arguments object containing values', () => {
      expect(isEmpty(getArguments(1))).toBe(false)
    })

    test('IE41: should return true for an empty jQuery-like collection', () => {
      const collection = {
        length: 0,
        splice() {}
      }

      expect(isEmpty(collection)).toBe(true)
    })

    test('IE42: should return false for a non-empty jQuery-like collection', () => {
      const collection = {
        0: 'item',
        length: 1,
        splice() {}
      }

      expect(isEmpty(collection)).toBe(false)
    })

    test('IE43: should return false for an ordinary object with length zero', () => {
      expect(isEmpty({ length: 0 })).toBe(false)
    })
  })

  // 8. Prototypes, functions and nested objects
  describe('prototypes, functions and nested objects', () => {
    test('IE44: should return true for an empty constructor prototype', () => {
      function Example() {}

      expect(isEmpty(Example.prototype)).toBe(true)
    })

    test('IE45: should return false for a constructor prototype with an own property', () => {
      function Example() {}

      Example.prototype.name = 'test'

      expect(isEmpty(Example.prototype)).toBe(false)
    })

    test('IE46: should return true for a function without enumerable properties', () => {
      function example() {}

      expect(isEmpty(example)).toBe(true)
    })

    test('IE47: should return false for a function with a custom enumerable property', () => {
      function example() {}
      example.test = true

      expect(isEmpty(example)).toBe(false)
    })

    test('IE48: should return false for an object containing a nested empty object', () => {
      expect(isEmpty({ a: {} })).toBe(false)
    })

    test('IE49: should return false for an object containing an empty array', () => {
      expect(isEmpty({ a: [] })).toBe(false)
    })
  })
})
