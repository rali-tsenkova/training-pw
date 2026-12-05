import { describe, test, expect } from 'vitest';
import { isValidTitle } from './task6-validation';

// TASK 6 · Write at least 4 tests for isValidTitle.
// Requirements:
//   - give every test a name that reads like a sentence
//   - follow Arrange · Act · Assert
//   - test the boundaries: 4 characters (invalid), 5 (valid), 100 (valid), 101 (invalid)
//   - one test for a title with spaces around it, e.g. '  abc  ' (only 3 real characters)
//   - bonus: use test.each for the boundary cases
//
// Hint: 'a'.repeat(100) creates a string of 100 characters.
//
// The example below is done for you. Replace test.todo lines with real tests.

describe('isValidTitle', () => {
  test('returns true for a normal title', () => {
    // Arrange
    const title = 'Broken street light';

    // Act
    const result = isValidTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test.each([
    [false, 4],
    [true, 5],
    [true, 100],
    [false, 101]
  ])('returns %s for a title with %i characters', (expected, char) => {
    const title = "a".repeat(char);
    const result = isValidTitle(title)
    expect(result).toBe(expected);
  });

  test.each([
    [false, 3],
    [true, 5],
  ])('ignores spaces and returns %s for a title with %i characters', (expected, char) => {
    const chars = "a".repeat(char);
    const title = `  ${chars}  `;
    expect(isValidTitle(title)).toBe(expected);
  });
});