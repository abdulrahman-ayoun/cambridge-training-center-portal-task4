import { TRAINERS } from './trainers';
import { TRAINING_CENTERS } from './training-centers';

describe('Mock data', () => {
  it('has at least six training centers and six trainers', () => {
    expect(TRAINING_CENTERS.length).toBeGreaterThanOrEqual(6);
    expect(TRAINERS.length).toBeGreaterThanOrEqual(6);
  });

  it('uses unique ids', () => {
    expect(new Set(TRAINING_CENTERS.map((c) => c.id)).size).toBe(TRAINING_CENTERS.length);
    expect(new Set(TRAINERS.map((t) => t.id)).size).toBe(TRAINERS.length);
  });

  it('includes Active and Inactive statuses', () => {
    for (const records of [TRAINING_CENTERS, TRAINERS]) {
      const statuses = records.map((r) => r.accreditationStatus);
      expect(statuses).toContain('Active');
      expect(statuses).toContain('Inactive');
    }
  });

  it('every trainer references an existing training center', () => {
    const centerIds = TRAINING_CENTERS.map((c) => c.id);
    for (const trainer of TRAINERS) {
      expect(centerIds).toContain(trainer.trainingCenterId);
    }
  });
});
