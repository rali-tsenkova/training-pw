import { describe, test, expect } from 'vitest';
import { toRequest } from './s10validation';

const validRequest = {
    id: 1,
    title: 'Fix pothole',
    priority: 3,
    status: 'Submitted',
    hoursOpen: 12,
};

describe('valid Request test', () => {

    test('returns a ServiceRequest when input is valid', () => {
        expect(toRequest(validRequest)).toEqual(validRequest);
    });
});

describe('object validation test', () => {
    test.each([
        null,
        undefined,
        [],
        'request',
        123,
        true,
    ])('throws when value is not a valid object: \n $value', (value) => {
        expect(() => toRequest(value)).toThrow('Must be an object');
    });
});

describe('id validation test', () => {
    test('throws when id is missing', () => {
        expect(() => toRequest({ ...validRequest, id: undefined })).toThrow('Must be a number');
    });

    test('throws when id is not a number', () => {
        expect(() => toRequest({ ...validRequest, id: '1' })).toThrow('Must be a number');
    });
});

describe('title validation test', () => {
    test('accept valid title', () => {
        expect(() => toRequest({ ...validRequest, title: "5symb" })).not.toThrow('At least 5 characters');
    });

    test('throws when title is missing', () => {
        expect(() => toRequest({ ...validRequest, title: undefined })).toThrow('At least 5 characters');
    });

    test('throws when title lenghr is less than 5 symbols', () => {
        expect(() => toRequest({ ...validRequest, title: 'abcd' })).toThrow('At least 5 characters');
    });

    test('throws when title is not a string', () => {
        expect(() =>
            toRequest({ ...validRequest, title: 123 })).toThrow('At least 5 characters');
    });
});

describe('priority validation test', () => {
    test.each([1, 3, 5])('accept prioriti in range 1-5', (priority) => {
        expect(() => toRequest({ ...validRequest, priority, })).not.toThrow();
    });

    test.each([0, 6])('throws when priority %i is outside 1-5', (priority) => {
        expect(() => toRequest({ ...validRequest, priority })).toThrow('Priority not in range 1-5.');
    });

    test('throws when priority is not a number', () => {
        expect(() => toRequest({ ...validRequest, priority: '1' })).toThrow('Priority not in range 1-5.');
    });
});

describe('status validation test', () => {

    test.each([
        'Submitted',
        'In Review',
        'Resolved',
    ])('accepts valid status "%s"', (status) => {
        expect(() => toRequest({ ...validRequest, status, })).not.toThrow();
    });

    test.each([
        'Open',
        '',
    ])('throws when status is "$status"', (status) => {
        expect(() => toRequest({ ...validRequest, status, })).toThrow('Status is not within expected values.');
    });
});

describe('hoursOpen validation test', () => {

    test('accepts positive number', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: 2 })).not.toThrow();
    });

    test('accepts 0 hours open', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: 0 })).not.toThrow();
    });

    test('throws when hoursOpen is negative', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: -1 })).toThrow('Cannot have negative hours open.');
    });

    test('throws when hoursOpen is not a number', () => {
        expect(() => toRequest({ ...validRequest, hoursOpen: '5' })).toThrow('Cannot have negative hours open.');
    });
});