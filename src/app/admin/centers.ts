import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminNav } from './nav';
import { TrainingCenter } from '../models/training-center';
import { TrainingCenterService } from '../services/training-center.service';

@Component({
  imports: [AdminNav, ReactiveFormsModule],
  templateUrl: './centers.html',
  styleUrl: './admin.css',
})
export class ManageCenters {
  readonly service = inject(TrainingCenterService);

  readonly editing = signal<number | null>(null);
  readonly message = signal('');
  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    location: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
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
  open(dialog: HTMLDialogElement, item?: TrainingCenter) {
    this.editing.set(item?.id ?? null);
    this.form.reset(item);
    this.message.set('');
    dialog.showModal();
  }
  save(dialog: HTMLDialogElement) {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const id = this.editing();
    const data = this.form.getRawValue();
    data.name = data.name.trim();
    data.location = data.location.trim();
    data.description = data.description.trim();
    data.accreditationStatus = data.accreditationStatus.trim();
    data.accreditationDate = data.accreditationDate.trim();
    if (id === null) this.service.add(data);
    else this.service.update(id, data);
    dialog.close();
    this.message.set(data.name + ' saved.');
  }
  withdraw(item: TrainingCenter) {
    if (
      confirm(
        'Withdraw accreditation for ' +
          item.name +
          '? Its trainers will also be hidden from public listings.',
      )
    ) {
      this.service.withdraw(item.id);
      this.message.set(item.name + ' is now inactive.');
    }
  }
}
