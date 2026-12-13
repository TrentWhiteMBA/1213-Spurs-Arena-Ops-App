export type ThemeMode = 'SPURS_SILVER' | 'FIESTA_CLASSIC';

export type LevelTab =
  | 'EVENT LEVEL'
  | 'CHARTER'
  | 'PLAZA'
  | 'TERRACE'
  | 'BALCONY'
  | 'HOT SHEET';

export type ShiftCode = 'AM' | 'MID' | 'EVENT';
export type DeptCode = 'ARENA OPS' | 'GREG / FURNITURE';

export interface OpsTask {
  id: string;
  level: LevelTab;
  title: string;
  zone: string;
  dept: DeptCode;
  shift: ShiftCode;
  assignedTo: string | null;
  status: 'open' | 'claimed' | 'done' | 'blocked';
}
