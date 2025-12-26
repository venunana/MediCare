import { describe, it, expect } from '@jest/globals';
import { anonymizePatient, anonymizePatients } from '../anonymizePatient.js';

describe('anonymizePatient', () => {
  it('should remove PII fields and keep age, gender, bht', () => {
    const patient = {
      id: 1,
      patientName: 'John Doe',
      age: 45,
      gender: 'Male',
      bht: 12345,
      nic: '123456789V',
      phone: '0771234567',
      emergencyPhone: '0777654321',
      tpNo: 'TP001',
      phnNumber: 987654,
      clinicNo: 'CL001',
      surgery: 'Colon Resection',
      dateOfSx: '2024-01-15',
    };

    const anonymized = anonymizePatient(patient, 1);

    // Should remove PII
    expect(anonymized.patientName).toBeUndefined();
    expect(anonymized.nic).toBeUndefined();
    expect(anonymized.phone).toBeUndefined();
    expect(anonymized.emergencyPhone).toBeUndefined();
    expect(anonymized.tpNo).toBeUndefined();
    expect(anonymized.phnNumber).toBeUndefined();
    expect(anonymized.clinicNo).toBeUndefined();
    expect(anonymized.id).toBeUndefined();

    // Should keep age, gender, bht
    expect(anonymized.age).toBe(45);
    expect(anonymized.gender).toBe('Male');
    expect(anonymized.bht).toBe(12345);

    // Should add recordId
    expect(anonymized.recordId).toBe(1);

    // Should keep other non-PII fields
    expect(anonymized.surgery).toBe('Colon Resection');
    expect(anonymized.dateOfSx).toBe('2024-01-15');
  });

  it('should use provided recordId', () => {
    const patient = { id: 100, age: 30, gender: 'Female', bht: 99999 };
    const anonymized = anonymizePatient(patient, 42);
    expect(anonymized.recordId).toBe(42);
  });

  it('should use patient.id as recordId if recordId not provided', () => {
    const patient = { id: 100, age: 30, gender: 'Female', bht: 99999 };
    const anonymized = anonymizePatient(patient);
    expect(anonymized.recordId).toBe(100);
  });

  it('should use 0 as recordId if no id available', () => {
    const patient = { age: 30, gender: 'Female', bht: 99999 };
    const anonymized = anonymizePatient(patient);
    expect(anonymized.recordId).toBe(0);
  });

  it('should handle null/undefined values for age, gender, bht', () => {
    const patient = {
      id: 1,
      patientName: 'Test',
      age: null,
      gender: undefined,
      bht: null,
    };

    const anonymized = anonymizePatient(patient, 1);

    expect(anonymized.age).toBeNull();
    expect(anonymized.gender).toBeUndefined();
    expect(anonymized.bht).toBeNull();
    expect(anonymized.recordId).toBe(1);
  });

  it('should return original value if not an object', () => {
    expect(anonymizePatient(null)).toBeNull();
    expect(anonymizePatient(undefined)).toBeUndefined();
    expect(anonymizePatient('string')).toBe('string');
    expect(anonymizePatient(123)).toBe(123);
  });
});

describe('anonymizePatients', () => {
  it('should anonymize array of patients with sequential recordIds', () => {
    const patients = [
      { id: 1, patientName: 'John', age: 45, gender: 'Male', bht: 111 },
      { id: 2, patientName: 'Jane', age: 30, gender: 'Female', bht: 222 },
      { id: 3, patientName: 'Bob', age: 50, gender: 'Male', bht: 333 },
    ];

    const anonymized = anonymizePatients(patients);

    expect(anonymized).toHaveLength(3);
    expect(anonymized[0].recordId).toBe(1);
    expect(anonymized[0].patientName).toBeUndefined();
    expect(anonymized[0].age).toBe(45);

    expect(anonymized[1].recordId).toBe(2);
    expect(anonymized[1].patientName).toBeUndefined();
    expect(anonymized[1].age).toBe(30);

    expect(anonymized[2].recordId).toBe(3);
    expect(anonymized[2].patientName).toBeUndefined();
    expect(anonymized[2].age).toBe(50);
  });

  it('should return original value if not an array', () => {
    expect(anonymizePatients(null)).toBeNull();
    expect(anonymizePatients(undefined)).toBeUndefined();
    expect(anonymizePatients({})).toEqual({});
    expect(anonymizePatients('string')).toBe('string');
  });

  it('should handle empty array', () => {
    expect(anonymizePatients([])).toEqual([]);
  });
});






