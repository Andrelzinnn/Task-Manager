export interface Task {
  id: string;
  name: string;
  description: string;
  isFinalized: boolean;
  createdAt: Date;
  finalizedAt?: Date;
}
