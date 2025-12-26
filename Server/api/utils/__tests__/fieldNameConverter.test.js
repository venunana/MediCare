import { describe, it, expect } from '@jest/globals';
import { toCamelCase, toDatabaseCase } from '../fieldNameConverter.js';

describe('toCamelCase', () => {
  it('should convert database field names to camelCase', () => {
    const dbData = {
      patientname: 'John Doe',
      emergencyphone: '0771234567',
      clinicno: 'CL001',
      phnnumber: 123456,
      tpno: 'TP001',
      dateofsx: '2024-01-15',
      postophb: 12.5,
    };

    const camelData = toCamelCase(dbData);

    expect(camelData.patientName).toBe('John Doe');
    expect(camelData.emergencyPhone).toBe('0771234567');
    expect(camelData.clinicNo).toBe('CL001');
    expect(camelData.phnNumber).toBe(123456);
    expect(camelData.tpNo).toBe('TP001');
    expect(camelData.dateOfSx).toBe('2024-01-15');
    expect(camelData.postopHb).toBe(12.5);
  });

  it('should keep simple lowercase fields unchanged (age, gender, bht)', () => {
    const dbData = {
      age: 45,
      gender: 'Male',
      bht: 12345,
      surgery: 'Colon Resection',
    };

    const camelData = toCamelCase(dbData);

    expect(camelData.age).toBe(45);
    expect(camelData.gender).toBe('Male');
    expect(camelData.bht).toBe(12345);
    expect(camelData.surgery).toBe('Colon Resection');
  });

  it('should handle arrays', () => {
    const dbData = [
      { patientname: 'John', age: 45 },
      { patientname: 'Jane', age: 30 },
    ];

    const camelData = toCamelCase(dbData);

    expect(camelData).toHaveLength(2);
    expect(camelData[0].patientName).toBe('John');
    expect(camelData[0].age).toBe(45);
    expect(camelData[1].patientName).toBe('Jane');
    expect(camelData[1].age).toBe(30);
  });

  it('should handle null and undefined', () => {
    expect(toCamelCase(null)).toBeNull();
    expect(toCamelCase(undefined)).toBeUndefined();
  });

  it('should handle non-object values', () => {
    expect(toCamelCase('string')).toBe('string');
    expect(toCamelCase(123)).toBe(123);
    expect(toCamelCase(true)).toBe(true);
  });

  it('should handle nested objects', () => {
    const dbData = {
      patientname: 'John',
      nested: {
        emergencyphone: '0771234567',
        clinicno: 'CL001',
      },
    };

    const camelData = toCamelCase(dbData);

    expect(camelData.patientName).toBe('John');
    expect(camelData.nested.emergencyPhone).toBe('0771234567');
    expect(camelData.nested.clinicNo).toBe('CL001');
  });

  it('should handle case-insensitive field names', () => {
    const dbData = {
      PATIENTNAME: 'John',
      PatientName: 'Jane',
      patientname: 'Bob',
    };

    const camelData = toCamelCase(dbData);

    // All should map to patientName
    expect(camelData.patientName).toBeDefined();
  });
});

describe('toDatabaseCase', () => {
  it('should convert camelCase to database field names', () => {
    const camelData = {
      patientName: 'John Doe',
      emergencyPhone: '0771234567',
      clinicNo: 'CL001',
      phnNumber: 123456,
      tpNo: 'TP001',
      dateOfSx: '2024-01-15',
      postopHb: 12.5,
    };

    const dbData = toDatabaseCase(camelData);

    expect(dbData.patientname).toBe('John Doe');
    expect(dbData.emergencyphone).toBe('0771234567');
    expect(dbData.clinicno).toBe('CL001');
    expect(dbData.phnnumber).toBe(123456);
    expect(dbData.tpno).toBe('TP001');
    expect(dbData.dateofsx).toBe('2024-01-15');
    expect(dbData.postophb).toBe(12.5);
  });

  it('should keep simple lowercase fields unchanged', () => {
    const camelData = {
      age: 45,
      gender: 'Male',
      bht: 12345,
      surgery: 'Colon Resection',
    };

    const dbData = toDatabaseCase(camelData);

    expect(dbData.age).toBe(45);
    expect(dbData.gender).toBe('Male');
    expect(dbData.bht).toBe(12345);
    expect(dbData.surgery).toBe('Colon Resection');
  });

  it('should handle arrays', () => {
    const camelData = [
      { patientName: 'John', age: 45 },
      { patientName: 'Jane', age: 30 },
    ];

    const dbData = toDatabaseCase(camelData);

    expect(dbData).toHaveLength(2);
    expect(dbData[0].patientname).toBe('John');
    expect(dbData[0].age).toBe(45);
    expect(dbData[1].patientname).toBe('Jane');
    expect(dbData[1].age).toBe(30);
  });

  it('should handle null and undefined', () => {
    expect(toDatabaseCase(null)).toBeNull();
    expect(toDatabaseCase(undefined)).toBeUndefined();
  });

  it('should handle non-object values', () => {
    expect(toDatabaseCase('string')).toBe('string');
    expect(toDatabaseCase(123)).toBe(123);
    expect(toDatabaseCase(true)).toBe(true);
  });

  it('should handle nested objects', () => {
    const camelData = {
      patientName: 'John',
      nested: {
        emergencyPhone: '0771234567',
        clinicNo: 'CL001',
      },
    };

    const dbData = toDatabaseCase(camelData);

    expect(dbData.patientname).toBe('John');
    expect(dbData.nested.emergencyphone).toBe('0771234567');
    expect(dbData.nested.clinicno).toBe('CL001');
  });

  it('should round-trip convert correctly', () => {
    const original = {
      patientName: 'John',
      age: 45,
      gender: 'Male',
      bht: 12345,
      dateOfSx: '2024-01-15',
    };

    const dbCase = toDatabaseCase(original);
    const backToCamel = toCamelCase(dbCase);

    expect(backToCamel.patientName).toBe(original.patientName);
    expect(backToCamel.age).toBe(original.age);
    expect(backToCamel.gender).toBe(original.gender);
    expect(backToCamel.bht).toBe(original.bht);
    expect(backToCamel.dateOfSx).toBe(original.dateOfSx);
  });
});






