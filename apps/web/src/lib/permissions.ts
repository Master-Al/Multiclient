export type Permission =
  | 'users.read'
  | 'users.manage'
  | 'roles.manage'
  | 'tenants.manage'
  | 'subscriptions.manage'
  | 'hr.read'
  | 'hr.manage'
  | 'accounting.read'
  | 'accounting.manage'
  | 'booking.read'
  | 'booking.manage'
  | 'audit.read';

export function hasPermissions(user: { permissions?: string[] } | null, required: Permission[]) {
  if (!user || !user.permissions) {
    return false;
  }
  return required.every((perm) => user.permissions?.includes(perm));
}
