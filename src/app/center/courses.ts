import { Component, computed, inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Course } from '../models/course';
import { CourseService, validDate } from '../services/course.service';
import { TrainerService } from '../services/trainer.service';
import { CenterContextService } from '../services/center-context.service';
@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './courses.html',
  styleUrl: './portal.css',
})
export class ManageCourses {
  readonly service = inject(CourseService);
  readonly directory = inject(TrainerService);
  private context = inject(CenterContextService);
  readonly trainers = computed(() => this.directory.byCenter(this.context.selectedId() ?? NaN));
  readonly query = signal('');
  readonly message = signal('');
  readonly editing = signal<number | null>(null);
  readonly visible = signal(false);
  readonly results = computed(() =>
    this.service
      .selected()
      .filter((row) => row.title.toLowerCase().includes(this.query().trim().toLowerCase())),
  );
  readonly form = new FormGroup(
    {
      title: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern(/\S/)],
      }),
      description: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern(/\S/)],
      }),
      trainerId: new FormControl(0, {
        nonNullable: true,
        validators: [
          Validators.required,
          (control) =>
            this.trainers().some((t) => t.id === control.value) ? null : { unknown: true },
        ],
      }),
      trainingHours: new FormControl<number | null>(null, {
        nonNullable: true,
        validators: [
          Validators.required,
          (control) =>
            Number.isFinite(control.value) && control.value > 0 ? null : { positive: true },
        ],
      }),
      startDate: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          (control) => (validDate(control.value) ? null : { date: true }),
        ],
      }),
      endDate: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          (control) => (validDate(control.value) ? null : { date: true }),
        ],
      }),
    },
    {
      validators: (group) => {
        const { startDate, endDate } = group.value;
        return startDate && endDate && endDate < startDate ? { order: true } : null;
      },
    },
  );
  open(row?: Course) {
    this.form.reset(row);
    this.editing.set(row?.id ?? null);
    this.message.set('');
    this.visible.set(true);
  }
  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const data = this.form.getRawValue();
    data.title = data.title.trim();
    data.description = data.description.trim();
    data.startDate = data.startDate.trim();
    data.endDate = data.endDate.trim();
    if (data.trainingHours === null) return;
    const draft = { ...data, trainingHours: data.trainingHours };
    const id = this.editing();
    if (id === null) this.service.add(draft);
    else this.service.update(id, draft);
    this.query.set('');
    this.visible.set(false);
    this.message.set(data.title + ' saved.');
  }
  remove(row: Course) {
    if (confirm('Remove ' + row.title + ' from this center?')) {
      this.service.remove(row.id);
      this.message.set(row.title + ' removed.');
    }
  }
}
