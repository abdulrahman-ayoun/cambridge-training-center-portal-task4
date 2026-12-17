import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminNav } from './nav';
import { Trainer } from '../models/trainer';
import { TrainerService } from '../services/trainer.service';
import { TrainingCenterService } from '../services/training-center.service';
@Component({
  imports: [AdminNav, ReactiveFormsModule],
  templateUrl: './trainers.html',
  styleUrl: './admin.css',
})
export class ManageTrainers {
  readonly service = inject(TrainerService);
  readonly centers = inject(TrainingCenterService);
  readonly editing = signal<number | null>(null);
  readonly message = signal('');
  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    specialization: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    trainingCenterId: new FormControl(0, {
      nonNullable: true,
      validators: [
        Validators.required,
        (c) => (this.centers.findById(c.value) ? null : { unknownCenter: true }),
      ],
    }),
    accreditationStatus: new FormControl('Active', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    accreditationDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
  });
  open(dialog: HTMLDialogElement, item?: Trainer) {
    this.editing.set(item?.id ?? null);
    this.form.reset(item);
    this.message.set('');
    dialog.showModal();
  }
  save(dialog: HTMLDialogElement) {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const id = this.editing();
    if (id !== null && !this.service.canAssign(id, this.form.controls.trainingCenterId.value)) {
      this.form.controls.trainingCenterId.setErrors({ assigned: true });
      return;
    }
    const data = this.form.getRawValue();
    data.name = data.name.trim();
    data.specialization = data.specialization.trim();
    data.accreditationStatus = data.accreditationStatus.trim();
    data.accreditationDate = data.accreditationDate.trim();
    if (id === null) this.service.add(data);
    else this.service.update(id, data);
    dialog.close();
    this.message.set(data.name + ' saved.');
  }
  withdraw(item: Trainer) {
    if (confirm('Withdraw accreditation for ' + item.name + '?')) {
      this.service.withdraw(item.id);
      this.message.set(item.name + ' is now inactive.');
    }
  }
}
