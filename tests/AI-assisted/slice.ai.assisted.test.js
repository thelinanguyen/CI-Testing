
import slice from '../../src/slice.js'

describe('slice', () => {
  // 1. Basic slicing behaviour
  describe('basic slicing', () => {
    const products = [
      'Laptop',
      'Wireless Mouse',
      'Mechanical Keyboard',
      'Monitor',
      'USB-C Hub'
    ]

    test('should return the entire array when no arguments are provided', () => {
      expect(slice(products)).toEqual(products)
    })

    test('should return the entire array when start is zero', () => {
      expect(slice(products, 0)).toEqual(products)
    })

    test('should return elements from start to the end when end is omitted', () => {
      expect(slice(products, 2)).toEqual([
        'Mechanical Keyboard',
        'Monitor',
        'USB-C Hub'
      ])
    })

    test('should return elements between start and end, excluding end', () => {
      expect(slice(products, 1, 3)).toEqual([
        'Wireless Mouse',
        'Mechanical Keyboard'
      ])
    })

    test('should return a single element when the range has length one', () => {
      expect(slice(products, 2, 3)).toEqual([
        'Mechanical Keyboard'
      ])
    })

    test('should return an empty array when start equals end', () => {
      expect(slice(products, 2, 2)).toEqual([])
    })

    test('should return an empty array when start is greater than end', () => {
      expect(slice(products, 4, 2)).toEqual([])
    })
  })

  // 2. Positive indexes and boundary conditions
  describe('positive indexes and boundaries', () => {
    const products = [
      'Laptop',
      'Wireless Mouse',
      'Mechanical Keyboard',
      'Monitor'
    ]

    test('should start slicing from the first element when start is zero', () => {
      expect(slice(products, 0, 2)).toEqual([
        'Laptop',
        'Wireless Mouse'
      ])
    })

    test('should return the last element when the range targets the final index', () => {
      expect(slice(products, 3, 4)).toEqual([
        'Monitor'
      ])
    })

    test('should return an empty array when start equals the array length', () => {
      expect(slice(products, 4)).toEqual([])
    })

    test('should return an empty array when start exceeds the array length', () => {
      expect(slice(products, 10)).toEqual([])
    })

    test('should include elements up to the array length when end exceeds it', () => {
      expect(slice(products, 1, 10)).toEqual([
        'Wireless Mouse',
        'Mechanical Keyboard',
        'Monitor'
      ])
    })

    test('should return an empty array when end is zero', () => {
      expect(slice(products, 0, 0)).toEqual([])
    })
  })

  // 3. Negative indexes
  describe('negative indexes', () => {
    const products = [
      'Laptop',
      'Wireless Mouse',
      'Mechanical Keyboard',
      'Monitor',
      'USB-C Hub'
    ]

    test('should count start from the end when start is negative', () => {
      expect(slice(products, -2)).toEqual([
        'Monitor',
        'USB-C Hub'
      ])
    })

    test('should count end from the end when end is negative', () => {
      expect(slice(products, 0, -1)).toEqual([
        'Laptop',
        'Wireless Mouse',
        'Mechanical Keyboard',
        'Monitor'
      ])
    })

    test('should support both negative start and end indexes', () => {
      expect(slice(products, -4, -1)).toEqual([
        'Wireless Mouse',
        'Mechanical Keyboard',
        'Monitor'
      ])
    })

    test('should return the entire array when start is more negative than its length', () => {
      expect(slice(products, -10)).toEqual(products)
    })

    test('should return an empty array when end is more negative than the array length', () => {
      expect(slice(products, 0, -10)).toEqual([])
    })

    test('should return an empty array when both indexes are negative and start resolves after end', () => {
      expect(slice(products, -1, -3)).toEqual([])
    })

    test('should return the last element when start is negative one and end is omitted', () => {
      expect(slice(products, -1)).toEqual([
        'USB-C Hub'
      ])
    })
  })

  // 4. Default arguments and nullish indexes
  describe('default arguments', () => {
    const products = [
      'Laptop',
      'Wireless Mouse',
      'Keyboard',
      'Monitor'
    ]

    test('should use zero as start when start is undefined', () => {
      expect(slice(products, undefined, 2)).toEqual([
        'Laptop',
        'Wireless Mouse'
      ])
    })

    test('should use zero as start when start is null', () => {
      expect(slice(products, null, 2)).toEqual([
        'Laptop',
        'Wireless Mouse'
      ])
    })

    test('should use array length as end when end is undefined', () => {
      expect(slice(products, 1, undefined)).toEqual([
        'Wireless Mouse',
        'Keyboard',
        'Monitor'
      ])
    })

    test('should treat null end as zero rather than using the default array length', () => {
      expect(slice(products, 1, null)).toEqual([])
    })

    test('should use both default indexes when start and end are undefined', () => {
      expect(slice(products, undefined, undefined)).toEqual(products)
    })
  })

  // 5. Empty arrays and nullish inputs
  describe('empty arrays and nullish inputs', () => {
    test('should return an empty array when the input array is empty', () => {
      expect(slice([])).toEqual([])
    })

    test('should return an empty array when slicing an empty array with indexes', () => {
      expect(slice([], 0, 1)).toEqual([])
      expect(slice([], -1, 1)).toEqual([])
    })

    test('should return an empty array when input is null', () => {
      expect(slice(null)).toEqual([])
    })

    test('should return an empty array when input is undefined', () => {
      expect(slice(undefined)).toEqual([])
    })

    test('should return an empty array for null input regardless of indexes', () => {
      expect(slice(null, 1, 3)).toEqual([])
    })

    test('should return an empty array for undefined input regardless of indexes', () => {
      expect(slice(undefined, -2, 2)).toEqual([])
    })
  })

  // 6. Sparse arrays
  describe('sparse arrays', () => {
    test('should return a dense array when slicing a sparse array', () => {
      const products = new Array(3)
      products[1] = 'Wireless Mouse'

      const result = slice(products)

      expect(result).toEqual([
        undefined,
        'Wireless Mouse',
        undefined
      ])

      expect(0 in result).toBe(true)
      expect(1 in result).toBe(true)
      expect(2 in result).toBe(true)
    })

    test('should preserve defined elements and fill holes with undefined', () => {
      const products = [
        'Laptop',
        ,
        'Keyboard',
        ,
        'Monitor'
      ]

      const result = slice(products, 1, 4)

      expect(result).toEqual([
        undefined,
        'Keyboard',
        undefined
      ])

      expect(0 in result).toBe(true)
      expect(1 in result).toBe(true)
      expect(2 in result).toBe(true)
    })

    test('should return a dense array when slicing only a hole', () => {
      const products = ['Laptop', , 'Monitor']

      const result = slice(products, 1, 2)

      expect(result).toEqual([undefined])
      expect(0 in result).toBe(true)
    })

    test('should return an empty array when slicing a sparse array with zero length', () => {
      expect(slice(new Array(0))).toEqual([])
    })
  })

  // 7. Single-element arrays
  describe('single-element arrays', () => {
    test('should return the element when slicing the entire single-element array', () => {
      expect(slice(['Laptop'])).toEqual(['Laptop'])
    })

    test('should return an empty array when start is at the end of a single-element array', () => {
      expect(slice(['Laptop'], 1)).toEqual([])
    })

    test('should return the element when using a negative start index', () => {
      expect(slice(['Laptop'], -1)).toEqual(['Laptop'])
    })

    test('should return an empty array when end excludes the only element', () => {
      expect(slice(['Laptop'], 0, -1)).toEqual([])
    })
  })

  // 8. Different array element types
  describe('different element types', () => {
    test('should slice an array containing mixed data types', () => {
      const items = [
        'Laptop',
        1299.99,
        true,
        null,
        { name: 'Wireless Mouse' }
      ]

      expect(slice(items, 1, 4)).toEqual([
        1299.99,
        true,
        null
      ])
    })

    test('should preserve object references in the sliced array', () => {
      const product = {
        name: 'Mechanical Keyboard',
        price: 89.99
      }

      const products = [product, { name: 'Monitor' }]
      const result = slice(products, 0, 1)

      expect(result).toEqual([product])
      expect(result[0]).toBe(product)
    })

    test('should preserve nested array references in the sliced array', () => {
      const productCategories = [
        ['Electronics', 'Computers'],
        ['Accessories']
      ]

      const result = slice(productCategories, 0, 1)

      expect(result[0]).toBe(productCategories[0])
    })
  })

  // 9. Original array preservation
  describe('original array preservation', () => {
    test('should not modify the original array', () => {
      const products = [
        'Laptop',
        'Wireless Mouse',
        'Keyboard',
        'Monitor'
      ]

      const original = [...products]

      slice(products, 1, 3)

      expect(products).toEqual(original)
    })

    test('should return a new array rather than the original reference', () => {
      const products = ['Laptop', 'Monitor']

      const result = slice(products)

      expect(result).toEqual(products)
      expect(result).not.toBe(products)
    })

    test('should return an independent array when the result is modified', () => {
      const products = ['Laptop', 'Monitor']

      const result = slice(products)
      result[0] = 'Tablet'

      expect(products).toEqual(['Laptop', 'Monitor'])
      expect(result).toEqual(['Tablet', 'Monitor'])
    })
  })

  // 10. Numeric edge cases
  describe('numeric edge cases', () => {
    const products = ['Laptop', 'Mouse', 'Keyboard', 'Monitor']

    test('should support fractional start indexes through unsigned integer conversion', () => {
      expect(slice(products, 1.8, 3)).toEqual([
        'Mouse',
        'Keyboard'
      ])
    })

    test('should support fractional end indexes through unsigned integer conversion', () => {
      expect(slice(products, 1, 3.8)).toEqual([
        'Mouse',
        'Keyboard'
      ])
    })

    test('should treat NaN start as zero', () => {
      expect(slice(products, NaN, 2)).toEqual([
        'Laptop',
        'Mouse'
      ])
    })

    test('should treat NaN end as zero after length calculation', () => {
      expect(slice(products, 0, NaN)).toEqual([])
    })

    test('should return an empty array when start is positive infinity', () => {
      expect(slice(products, Infinity)).toEqual([])
    })

    test('should return the entire array when start is negative infinity', () => {
      expect(slice(products, -Infinity)).toEqual(products)
    })

    test('should return an empty array when end is positive infinity', () => {
      expect(slice(products, 0, Infinity)).toEqual(products)
    })

    test('should return an empty array when end is negative infinity', () => {
      expect(slice(products, 0, -Infinity)).toEqual([])
    })
  })
})
