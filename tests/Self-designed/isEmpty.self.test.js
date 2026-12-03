import isEmpty from '../../src/isEmpty.js'

describe('Self-designed tests for isEmpty.js', () => {

    test ('return true for empty string', () => {
        const result = isEmpty('');
        expect(result).toBe(true);
    });

    test ('return true for null', () => {
        const result = isEmpty(null);
        expect(result).toBe(true);
    });

    test ('return true for undefined', () => {
        const result = isEmpty(undefined);
        expect(result).toBe(true);
    });

    test ('return false for non-empty string', () => {
        const result = isEmpty('hello');
        expect(result).toBe(false);
    });

    // Boolean values have no enumerable properties
    test ('return true for true', () => {
        const result = isEmpty(true);
        expect(result).toBe(true);
    });

    test ('return true for integer', () => {
        const result = isEmpty(1);
        expect(result).toBe(true);
    });

    // Check for arrays
    test('returns true for an empty array', () => {
        expect(isEmpty([])).toBe(true);
    });    

    test ('return false for non-empty array', () => {
        const result = isEmpty([1, 2, 3]);
        expect(result).toBe(false);
    });

    // Check for objects
    test ('return true for empty object', () => {
        const result = isEmpty({});
        expect(result).toBe(true);
    });
    test ('return false for non-empty object', () => {
        const result = isEmpty({ 'a': 1 });
        expect(result).toBe(false);
    });

    // Check for Map and Set
    test('correctly handles empty and non-empty Maps', () => {
        const map = new Map();

        expect(isEmpty(map)).toBe(true);

        map.set('product', 'Laptop');

        expect(isEmpty(map)).toBe(false);
    });
    
    test('correctly handles empty and non-empty Sets', () => {
        const set = new Set();

        expect(isEmpty(set)).toBe(true);

        set.add('Laptop');

        expect(isEmpty(set)).toBe(false);
    });
});
