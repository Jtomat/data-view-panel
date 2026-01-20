import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatLabel } from '@angular/material/form-field';
import { MatFormField, MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';

export const MAT_TABLE = [
  MatSort,
  MatSortHeader,
  MatCheckbox,
  MatTable,
  MatColumnDef,
  MatHeaderCellDef,
  MatHeaderRowDef,
  MatRowDef,
  MatHeaderCell,
  MatCell,
  MatCellDef,
  MatHeaderRow,
  MatRow,
];

export const MAT_INPUT = [MatLabel, MatFormField, MatInput, MatFormField];

export const MAT_DROPDOWN = [MAT_INPUT, MatSelect, MatOption];
