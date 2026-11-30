export const roleHome = (role: string | null | undefined): string => {
  switch (role) {
    case 'superadmin': return '/superadmin';
    case 'admin':      return '/admin';
    case 'learner':    return '/learner';
    default:           return '/login';
  }
};
