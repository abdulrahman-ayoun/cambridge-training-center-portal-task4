import { Component, computed, inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Student } from '../models/student';
import { StudentService } from '../services/student.service';

@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './students.html',
  styleUrl: './portal.css',
})
export class ManageStudents {
  readonly service = inject(StudentService);

  readonly query = signal('');
  readonly message = signal('');
  readonly editing = signal<number | null>(null);
  readonly visible = signal(false);
  readonly results = computed(() =>
    this.service
      .selected()
      .filter((row) => row.fullName.toLowerCase().includes(this.query().trim().toLowerCase())),
  );
  readonly form = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
  });
  open(row?: Student) {
    this.form.reset(row);
    this.editing.set(row?.id ?? null);
    this.message.set('');
    this.visible.set(true);
  }
  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const data = this.form.getRawValue();
    data.fullName = data.fullName.trim();
    data.email = data.email.trim();
    data.phone = data.phone.trim();
    const draft = data;
    const id = this.editing();
    if (id === null) this.service.add(draft);
    else this.service.update(id, draft);
    this.query.set('');
    this.visible.set(false);
    this.message.set(data.fullName + ' saved.');
  }
  remove(row: Student) {
    if (confirm('Remove ' + row.fullName + ' from this center?')) {
      this.service.remove(row.id);
      this.message.set(row.fullName + ' removed.');
    }
  }
}
