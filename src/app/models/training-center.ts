export interface TrainingCenter {
  id: number;
  name: string;
  location: string;
  description: string;
  accreditationStatus: string; // "Active" or "Inactive"
  accreditationDate: string; // ISO date, e.g. "2023-03-15"
}
