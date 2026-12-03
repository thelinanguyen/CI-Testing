import add from '../../src/add.js'

describe('Self-designed tests for add.js', () => {
    
    test ('add two numbers', () => {
        const result = add(4,4);

        expect(result).toBe(8);
    });

    test ('add zero value', () => {
        const result = add(0,3);

        expect(result).toBe(3);
    });

    test ('add negative numbers', () => {
        const result = add(-3,-2);

        expect(result).toBe(-5);
    });

    test ('add negative and positive numbers', () => {
        const result = add(-3,2);

        expect(result).toBe(-1);
    });

    test ('add decimal numbers', () => {
        // Verify addition preserves decimal precision.
        const result = add(1.5,2.4);

        expect(result).toBe(3.9);
    });

    test ('two strings', () => {
        // String operands are concatenated.
        const result = add('hello', 'world');

        expect(result).toBe('helloworld');
    });

    test ('string and number', () => {
        // A numeric string is joined with the number.
        const result = add('4', 5);

        expect(result).toBe('45');
    });

    test ('string and number', () => {
        // Text strings are also concatenated with numbers.
        const result = add('hello', 5);

        expect(result).toBe('hello5');
    });

    test ('missing or undefined input', () => {
        // Undefined is replaced by the operation's default value.
        const result = add(undefined,4);

        expect(result).toBe(4);
    });

    test ('undefined inputs', () => {
        // Both undefined operands add to the default result.
        const result = add(undefined,undefined);

        expect(result).toBe(0);
    });

    test('null/NaN input', () => {
        expect(add(null, 5)).toBe(5);  // null is treated as 0 in addition   
        expect(add(NaN, 5)).toBe(NaN); // If there is input of NaN, the result is NaN

    });
});