import { TestBed } from '@angular/core/testing';
import { TrainerService } from './trainer.service';
import { TrainingCenterService } from './training-center.service';

describe('Shared accreditation state', () => {
  it('hides trainers without changing their status when a center is withdrawn', () => {
    const centers = TestBed.inject(TrainingCenterService);
    const trainers = TestBed.inject(TrainerService);
    const trainer = trainers.accredited()[0];
    const center = centers.findById(trainer.trainingCenterId)!;
    centers.withdraw(center.id);
    expect(trainers.accredited()).not.toContain(trainer);
    expect(trainers.active()).toContain(trainer);
    centers.update(center.id, center);
    expect(trainers.accredited()).toContain(trainer);
  });
  it('rejects unknown centers on creation and update', () => {
    const trainers = TestBed.inject(TrainerService);
    const original = trainers.all()[0];
    const invalid = { ...original, trainingCenterId: -1 };
    expect(() => trainers.add(invalid)).toThrow();
    expect(() => trainers.update(original.id, invalid)).toThrow();
    expect(trainers.findById(original.id)).toEqual(original);
  });
  it('assigns unique IDs and keeps withdrawn records', () => {
    const centers = TestBed.inject(TrainingCenterService);
    const sample = centers.all()[0];
    const a = centers.add(sample);
    centers.withdraw(a);
    const b = centers.add(sample);
    expect(a).not.toBe(b);
    expect(centers.findById(a)?.accreditationStatus).toBe('Inactive');
    expect(centers.accredited().some((c) => c.id === a)).toBe(false);
  });
});
