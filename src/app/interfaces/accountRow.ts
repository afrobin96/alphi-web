import { Plan } from "../services/superadmin";

export interface AccountRow {
  id: number;
  username: string;
  email: string | null;
  role: 'superadmin' | 'admin' | 'learner';
  subscriptionPlan: Plan;
  subscriptionExpiresAt: string | null;
  monthlyTokensUsed: number;
  dailyTokensUsed: number;
  createdAt: string;
}
