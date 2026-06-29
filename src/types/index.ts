export interface Doctor {
  id: string;
  membershipNumber: string;
  name: string;
}

export interface Entry {
  id: string;
  membershipNumber: string;
  doctorName: string;
  totalAmount: number;
  burdenAmount: number;
  date: string;
}

export interface DayStatus {
  actualAmount: number;
  totalBurden: number;
  difference: number;
  date: string;
  status: 'closed';
  closedAt: string;
}