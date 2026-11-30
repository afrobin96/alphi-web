export interface SuperadminStats {
  totalUsers: number;
  roles: { superadmin: number; admin: number; learner: number };
  learnersByPlan: { free: number; starter: number; pro: number };
}
