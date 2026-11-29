import { describe, test, expect } from 'vitest';
import { idFormat, slaHours, isOverdue, isTitleValid, isValidCategory, summaryPrint } from './hw07-request-utils';
import { allowedCategories } from './hw07-main';

describe('isFormat tests', () => {

    test('idFormat returns formated request ID', () => {
        const testId: number = 1;
        expect(idFormat(testId)).toEqual(`REQ-${testId}`);
    });
});

describe('slaHours tests', () => {

    test('slaHours returns 4 hours for priority 1', () => {
        expect(slaHours(1)).toBe(4);
    });

    test('slaHours returns 24 hours for priority 2', () => {
        expect(slaHours(1)).toBe(4);
    });

    test('slaHours returns 24 hours for priority is <= 3', () => {
        expect(slaHours(1)).toBe(4);
    });

    test.each([
        { priority: 1, expected: 4 },
        { priority: 2, expected: 24 },
        { priority: 3, expected: 24 },
        { priority: 4, expected: 72 },
        { priority: 5, expected: 72 },
    ])('returns $expected hours for priority $priority', ({ priority, expected }) => {
        const result = slaHours(priority);
        expect(result).toBe(expected);
    });
});

describe("title validation tests", () => {

    test.each([
        ['abcde', true],
        ['Abcdefg', true],
        ['abc', false],
        ['A'.repeat(100), true],
        ['A'.repeat(101), false],
    ])('isTitleValid returns $expected for title $title', (title, expected) => {
        const result = isTitleValid(title);
        expect(result).toBe(expected);
    });
});

describe("category validation tests", () => {

    test.each([
        ['Roads', true],
        ['Lighting', true],
        ['Parks', true],
        ['Cleanup', true],
        ['Trees', true],
        ['water', false],
        ['street', false],
        ['', false],
    ])('isValidCategory returns $expected for category "$category"', (category, expected) => {
        const result = isValidCategory(category, allowedCategories);
        expect(result).toBe(expected);
    });
});