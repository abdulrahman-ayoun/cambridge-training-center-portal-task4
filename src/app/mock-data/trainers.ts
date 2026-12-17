import { Trainer } from '../models/trainer';

// Fictional sample data. Every trainer has a unique id and a trainingCenterId
// that matches the id of a center in training-centers.ts.
export const TRAINERS: Trainer[] = [
  { id: 1, name: 'Alex Morgan', specialization: 'Technology and Digital Skills', trainingCenterId: 5, accreditationStatus: 'Active', accreditationDate: '2022-02-14' },
  { id: 2, name: 'Sarah Lee', specialization: 'Communication Skills', trainingCenterId: 7, accreditationStatus: 'Active', accreditationDate: '2023-06-01' },
  { id: 3, name: 'Daniel Smith', specialization: 'Business and Management', trainingCenterId: 4, accreditationStatus: 'Active', accreditationDate: '2024-02-20' },
  { id: 4, name: 'Layla Khoury', specialization: 'Electronics and Design', trainingCenterId: 2, accreditationStatus: 'Active', accreditationDate: '2021-09-12' },
  { id: 5, name: 'Tom Becker', specialization: 'Project Planning', trainingCenterId: 1, accreditationStatus: 'Active', accreditationDate: '2023-01-25' },
  { id: 6, name: 'Priya Nair', specialization: 'Accounting and Finance', trainingCenterId: 8, accreditationStatus: 'Inactive', accreditationDate: '2020-08-30' }, // hidden: trainer is inactive
  { id: 7, name: 'Omar Reyes', specialization: 'Customer Service', trainingCenterId: 3, accreditationStatus: 'Active', accreditationDate: '2021-03-09' }, // hidden: center 3 is inactive
  { id: 8, name: 'Maya Collins', specialization: 'Career Coaching', trainingCenterId: 6, accreditationStatus: 'Active', accreditationDate: '2022-10-17' }, // hidden: center 6 is inactive
  { id: 9, name: 'Ethan Walsh', specialization: 'Web Development', trainingCenterId: 5, accreditationStatus: 'Inactive', accreditationDate: '2019-12-03' }, // hidden: trainer is inactive
];
