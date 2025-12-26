import { describe, it, expect, beforeEach, jest } from '@jest/globals';

// Create mocks before importing
const mockGetPatients = jest.fn();
const mockToCamelCase = jest.fn();

// Mock modules using unstable_mockModule for ES modules
await jest.unstable_mockModule('../../models/PatientModel.js', () => ({
  get_patients: mockGetPatients,
}));

await jest.unstable_mockModule('../fieldNameConverter.js', () => ({
  toCamelCase: mockToCamelCase,
}));

// Now import after mocks are set up
const { generateExport } = await import('../exportGenerator.js');

describe('exportGenerator', () => {
  const mockPatients = [
    {
      id: 1,
      patientname: 'John Doe',
      age: 45,
      gender: 'Male',
      bht: 12345,
      nic: '123456789V',
      phone: '0771234567',
      surgery: 'Colon Resection',
      dateofsx: '2024-01-15',
      anastomoticleak: 'No',
      woundinfection: 'No',
    },
    {
      id: 2,
      patientname: 'Jane Smith',
      age: 30,
      gender: 'Female',
      bht: 67890,
      nic: '987654321V',
      phone: '0777654321',
      surgery: 'Rectal Resection',
      dateofsx: '2024-02-20',
      anastomoticleak: 'Yes',
      woundinfection: 'No',
    },
    {
      id: 3,
      patientname: 'Bob Johnson',
      age: 55,
      gender: 'Male',
      bht: 11111,
      nic: '555555555V',
      phone: '0771111111',
      surgery: null,
      dateofsx: null,
      anastomoticleak: null,
      woundinfection: null,
    },
  ];

  const mockCamelCasePatients = [
    {
      id: 1,
      patientName: 'John Doe',
      age: 45,
      gender: 'Male',
      bht: 12345,
      nic: '123456789V',
      phone: '0771234567',
      surgery: 'Colon Resection',
      dateOfSx: '2024-01-15',
      anastomoticLeak: 'No',
      woundInfection: 'No',
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      age: 30,
      gender: 'Female',
      bht: 67890,
      nic: '987654321V',
      phone: '0777654321',
      surgery: 'Rectal Resection',
      dateOfSx: '2024-02-20',
      anastomoticLeak: 'Yes',
      woundInfection: 'No',
    },
    {
      id: 3,
      patientName: 'Bob Johnson',
      age: 55,
      gender: 'Male',
      bht: 11111,
      nic: '555555555V',
      phone: '0771111111',
      surgery: null,
      dateOfSx: null,
      anastomoticLeak: null,
      woundInfection: null,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    // Reset mocks to default behavior
    mockGetPatients.mockResolvedValue(mockPatients);
    mockToCamelCase.mockImplementation((data) => {
      if (!data || !Array.isArray(data)) return data;
      return data.map((item) => {
        const converted = { ...item };
        if (item.patientname) converted.patientName = item.patientname;
        if (item.dateofsx !== undefined) converted.dateOfSx = item.dateofsx;
        if (item.anastomoticleak !== undefined) converted.anastomoticLeak = item.anastomoticleak;
        if (item.woundinfection !== undefined) converted.woundInfection = item.woundinfection;
        return converted;
      });
    });
  });

  describe('generateExport - CSV format', () => {
    it('should generate CSV with selected fields', async () => {
      const result = await generateExport({}, ['recordId', 'age', 'gender', 'bht'], 'CSV');

      expect(result.extension).toBe('csv');
      expect(result.mimeType).toBe('text/csv');
      expect(result.data).toContain('recordId');
      expect(result.data).toContain('age');
      expect(result.data).toContain('gender');
      expect(result.data).toContain('bht');
      expect(result.data).not.toContain('patientName'); // Should be anonymized
      expect(result.data).not.toContain('nic'); // Should be anonymized
    });

    it('should include recordId even if not in selectedFields', async () => {
      const result = await generateExport({}, ['age', 'gender'], 'CSV');

      expect(result.data).toContain('recordId');
      expect(result.data).toContain('age');
      expect(result.data).toContain('gender');
    });

    it('should anonymize data (remove PII)', async () => {
      const result = await generateExport({}, ['recordId', 'age', 'gender', 'bht', 'surgery'], 'CSV');

      expect(result.data).not.toContain('John Doe');
      expect(result.data).not.toContain('Jane Smith');
      expect(result.data).not.toContain('123456789V');
      expect(result.data).toContain('surgery'); // Non-PII should remain
    });

    it('should preserve age, gender, bht when selected', async () => {
      const result = await generateExport({}, ['recordId', 'age', 'gender', 'bht'], 'CSV');

      const lines = result.data.split('\n');
      const dataLine = lines[1]; // First data row

      expect(dataLine).toContain('45');
      expect(dataLine).toContain('Male');
      expect(dataLine).toContain('12345');
    });

    it('should apply gender filter', async () => {
      const result = await generateExport({ gender: 'Male' }, ['recordId', 'age', 'gender'], 'CSV');

      const lines = result.data.split('\n').filter(line => line.trim() !== '');
      // Should have header + 2 male patients (John and Bob)
      expect(lines.length).toBe(3); // header + 2 data rows
      expect(result.data).toContain('Male');
      expect(result.data).not.toContain('Female');
    });

    it('should apply age range filter', async () => {
      const result = await generateExport(
        { ageMin: 40, ageMax: 50 },
        ['recordId', 'age'],
        'CSV'
      );

      const lines = result.data.split('\n').filter(line => line.trim() !== '');
      // Should have header + 1 patient (John, age 45)
      expect(lines.length).toBe(2); // header + 1 data row
      expect(result.data).toContain('45');
      expect(result.data).not.toContain('30');
      expect(result.data).not.toContain('55');
    });

    it('should apply status filter (Pre-Op)', async () => {
      const result = await generateExport({ status: 'Pre-Op' }, ['recordId', 'surgery'], 'CSV');

      const lines = result.data.split('\n').filter(line => line.trim() !== '');
      // Should have header + 1 patient (Bob, no surgery date)
      expect(lines.length).toBe(2); // header + 1 data row
    });

    it('should apply status filter (Post-Op)', async () => {
      const result = await generateExport({ status: 'Post-Op' }, ['recordId', 'dateOfSx'], 'CSV');

      const lines = result.data.split('\n').filter(line => line.trim() !== '');
      // Should have header + 2 patients (John and Jane, both have surgery dates)
      expect(lines.length).toBe(3); // header + 2 data rows
    });

    it('should apply surgery filter', async () => {
      const result = await generateExport({ surgery: 'Colon' }, ['recordId', 'surgery'], 'CSV');

      const lines = result.data.split('\n').filter(line => line.trim() !== '');
      // Should have header + 1 patient (John, Colon Resection)
      expect(lines.length).toBe(2); // header + 1 data row
      expect(result.data).toContain('Colon Resection');
    });

    it('should handle empty patient array', async () => {
      mockGetPatients.mockResolvedValueOnce([]);
      mockToCamelCase.mockReturnValueOnce([]);

      const result = await generateExport({}, ['recordId', 'age'], 'CSV');

      expect(result.data).toBe('');
    });

    it('should handle null/undefined values in CSV', async () => {
      const nullPatient = [{
        id: 1,
        patientname: 'Test',
        age: null,
        gender: undefined,
        bht: null,
      }];
      mockGetPatients.mockResolvedValueOnce(nullPatient);
      mockToCamelCase.mockReturnValueOnce([{
        id: 1,
        patientName: 'Test',
        age: null,
        gender: undefined,
        bht: null,
      }]);

      const result = await generateExport({}, ['recordId', 'age', 'gender', 'bht'], 'CSV');

      expect(result.data).toContain('recordId,age,gender,bht');
      // Should have empty values for null/undefined fields
      const lines = result.data.split('\n');
      expect(lines[1]).toContain('1'); // recordId=1
    });
  });

  describe('generateExport - JSON format', () => {
    it('should generate JSON with selected fields', async () => {
      const result = await generateExport({}, ['recordId', 'age', 'gender', 'bht'], 'JSON');

      expect(result.extension).toBe('json');
      expect(result.mimeType).toBe('application/json');

      const parsed = JSON.parse(result.data);
      expect(Array.isArray(parsed)).toBe(true);
      expect(parsed.length).toBe(3);
      expect(parsed[0]).toHaveProperty('recordId');
      expect(parsed[0]).toHaveProperty('age');
      expect(parsed[0]).toHaveProperty('gender');
      expect(parsed[0]).toHaveProperty('bht');
      expect(parsed[0]).not.toHaveProperty('patientName');
    });

    it('should anonymize data in JSON', async () => {
      const result = await generateExport({}, ['recordId', 'age', 'gender'], 'JSON');

      const parsed = JSON.parse(result.data);
      expect(parsed[0].patientName).toBeUndefined();
      expect(parsed[0].nic).toBeUndefined();
      expect(parsed[0].phone).toBeUndefined();
      expect(parsed[0].age).toBe(45);
      expect(parsed[0].gender).toBe('Male');
    });

    it('should apply filters in JSON export', async () => {
      const result = await generateExport({ gender: 'Female' }, ['recordId', 'age', 'gender'], 'JSON');

      const parsed = JSON.parse(result.data);
      expect(parsed.length).toBe(1);
      expect(parsed[0].gender).toBe('Female');
      expect(parsed[0].age).toBe(30);
    });
  });

  describe('generateExport - error handling', () => {
    it('should throw error for unsupported format', async () => {
      await expect(generateExport({}, ['recordId'], 'XML')).rejects.toThrow('Unsupported format');
    });

    it('should handle database errors gracefully', async () => {
      mockGetPatients.mockRejectedValueOnce(new Error('Database connection failed'));

      await expect(generateExport({}, ['recordId'], 'CSV')).rejects.toThrow('Database connection failed');
    });

    it('should handle empty filters object', async () => {
      const result = await generateExport({}, ['recordId', 'age'], 'CSV');

      expect(result.data).toBeTruthy();
      const lines = result.data.split('\n');
      expect(lines.length).toBeGreaterThan(1); // Should have data
    });
  });

  describe('generateExport - field selection', () => {
    it('should only include selected fields', async () => {
      const result = await generateExport({}, ['recordId', 'age'], 'CSV');

      const lines = result.data.split('\n');
      const headers = lines[0].split(',');
      expect(headers).toContain('recordId');
      expect(headers).toContain('age');
      expect(headers.length).toBe(2);
    });

    it('should always include recordId even if not selected', async () => {
      const result = await generateExport({}, ['age', 'gender'], 'CSV');

      const lines = result.data.split('\n');
      const headers = lines[0].split(',');
      expect(headers).toContain('recordId');
      expect(headers).toContain('age');
      expect(headers).toContain('gender');
    });
  });
});
