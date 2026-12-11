import { createFeatureSelector, createSelector } from "@ngrx/store";
import { staff } from "./staff.model";

// Entire Staff object from the Store
export const selectStaff = createFeatureSelector<staff>('staff');

// Optional: only the salary
export const selectSalary = createSelector(
  selectStaff,
  (state) => state.salary
);
