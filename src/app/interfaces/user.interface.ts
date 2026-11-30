export type UserRole = 'superadmin' | 'admin' | 'learner';

export interface UserData{
  id: number,
  username: string,
  role: UserRole,
  subscriptionPlan?: string;
  email?: string;
}
