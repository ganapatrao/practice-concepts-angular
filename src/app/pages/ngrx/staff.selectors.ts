import { createFeatureSelector, createSelector } from "@ngrx/store";
import { staff } from "./staff.model";

// Select the complete staff array from the store.
export const selectStaff = createFeatureSelector<staff[]>('staff');

// Build a memoized selector for one employee. The ID comes from the caller,
// and find() returns that employee (or null if the ID is not in the array).
export const selectStaffById = (id: number) =>
  createSelector(selectStaff, (staffList) =>
    staffList.find((employee) => employee.id === id) ?? null,
  );

// Derive a list containing only the salaries from the staff array.
export const selectSalary = createSelector(
  selectStaff,
  (staff) => staff.map((s) => s.salary)
);

