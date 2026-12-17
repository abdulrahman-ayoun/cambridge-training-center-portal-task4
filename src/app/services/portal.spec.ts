import { TestBed } from '@angular/core/testing';
import { CenterContextService } from './center-context.service';
import { StudentService } from './student.service';
import { CourseService } from './course.service';
import { TrainerService } from './trainer.service';
import { TrainingCenterService } from './training-center.service';
describe('Center portal', () => {
  function setup() {
    const context = TestBed.inject(CenterContextService);
    const students = TestBed.inject(StudentService);
    const courses = TestBed.inject(CourseService);
    const trainers = TestBed.inject(TrainerService);
    return { context, students, courses, trainers };
  }
  it('requires a real center before writing', () => {
    const { context, students, courses } = setup();
    expect(context.selectedId()).toBeNull();
    expect(() => context.select(-1)).toThrow();
    expect(() => students.add(students.all()[0])).toThrow();
    expect(() => courses.add(courses.all()[0])).toThrow();
  });
  it('checks every sample relationship', () => {
    const { context, students, courses, trainers } = setup();
    expect(students.all().length).toBeGreaterThanOrEqual(8);
    expect(courses.all().length).toBeGreaterThanOrEqual(6);
    for (const row of [...students.all(), ...courses.all()])
      expect(context.centers().some((c) => c.id === row.trainingCenterId)).toBe(true);
    for (const row of courses.all())
      expect(trainers.findById(row.trainerId)?.trainingCenterId).toBe(row.trainingCenterId);
  });
  it('isolates writes after switching centers', () => {
    const { context, students, courses } = setup();
    const s = students.all()[0],
      c = courses.all()[0];
    context.select(2);
    expect(() => students.update(s.id, s)).toThrow();
    expect(() => students.remove(s.id)).toThrow();
    expect(() => courses.update(c.id, c)).toThrow();
    expect(() => courses.remove(c.id)).toThrow();
    expect(() => courses.add(c)).toThrow();
    expect(students.selected()).not.toContain(s);
    expect(courses.selected()).not.toContain(c);
  });
  it('rejects bad hours, dates and trainer assignments', () => {
    const { context, courses } = setup();
    context.select(1);
    const row = courses.selected()[0];
    for (const bad of [
      { trainerId: 999 },
      { trainerId: 4 },
      { trainingHours: 0 },
      { trainingHours: -1 },
      { startDate: '2027-02-30' },
      { endDate: '2000-01-01' },
    ]) {
      expect(() => courses.update(row.id, { ...row, ...bad })).toThrow();
    }
  });
  it('accepts a same-day course and prevents moving its trainer', () => {
    const { context, courses, trainers } = setup();
    context.select(1);
    const c = courses.selected()[0];
    const id = courses.add({ ...c, endDate: c.startDate });
    expect(courses.findById(id)?.trainingCenterId).toBe(1);
    const trainer = trainers.findById(c.trainerId)!;
    expect(() => trainers.update(trainer.id, { ...trainer, trainingCenterId: 2 })).toThrow();
    courses.remove(id);
    expect(courses.findById(id)).toBeUndefined();
  });
  it('supports new admin centers without reusing removed student IDs', () => {
    const { context, students, courses, trainers } = setup();
    const id = TestBed.inject(TrainingCenterService).add(context.centers()[0]);
    context.select(id);
    expect(trainers.byCenter(id)).toEqual([]);
    expect(courses.selected()).toEqual([]);
    const s = students.all()[0];
    const first = students.add(s);
    expect(students.findById(first)?.trainingCenterId).toBe(id);
    students.remove(first);
    expect(students.add(s)).not.toBe(first);
  });
});
