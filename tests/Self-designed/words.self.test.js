import words from '../../src/words.js'

describe('Self-designed tests for words.js', () => {
    // Splits a simple sentence into words using the default pattern
    test ('splits string into words', () => {
        const result = words('hello world & friends');
        expect(result).toEqual(['hello', 'world', 'friends']);
    });

    // Splits a string into words using a custom regex pattern
    test ('splits string into words using regex', () => {
        const result = words('hello world & friends', /[^, ]+/g);
        expect(result).toEqual(['hello', 'world', '&', 'friends']);
    });

    // Returns an empty array when no matches are found
    test ('returns empty array when no matches found', () => {
        const result = words('hello world & friends', /xyz/g);
        expect(result).toEqual([]);
    });

    // Returns an empty array for an empty string
    test ('returns empty array for empty string', () => {
        const result = words('');
        expect(result).toEqual([]);
    });

      // Recognizes words containing letters and numbers
    test('handles alphanumeric words using the default pattern', () => {
        const result = words('item1 item2b abc321');
        expect(result).toEqual(['item1', 'item2b', 'abc321']);
    });

    // Handles words containing Unicode characters
    test('handles Unicode characters in a string', () => {
        const result = words('München Straße');

        expect(result).toEqual(['München', 'Straße']);
    });   

    // Uses the default pattern when the pattern argument is undefined
    test('uses the default pattern when the pattern is undefined', () => {
        const result = words('fred, barney, & pebbles', undefined);

        expect(result).toEqual(['fred', 'barney', 'pebbles']);
    });

    // Converts a null pattern into a regular expression
    test('handles a null pattern', () => {
        const result = words('fred, barney, & pebbles', null);
        expect(result).toEqual([]);
    });

    // Returns an empty array when the input is undefined or null
    test('returns an empty array for null or undefined input', () => {
        expect(words(undefined)).toEqual([]);
        expect(words(null)).toEqual([]);
    });
});
