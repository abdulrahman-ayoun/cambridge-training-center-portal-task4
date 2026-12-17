export interface Trainer {
  id: number;
  name: string;
  specialization: string;
  trainingCenterId: number; // id of an existing TrainingCenter
  accreditationStatus: string; // "Active" or "Inactive"
  accreditationDate: string; // ISO date, e.g. "2022-02-14"
}
