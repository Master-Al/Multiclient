'use client';

import { ReactNode } from 'react';
import { useAuth } from '../lib/auth';
import { Permission, hasPermissions } from '../lib/permissions';

export function PermissionGate({
  required,
  children
}: {
  required: Permission[];
  children: ReactNode;
}) {
  const { user } = useAuth();
  if (!hasPermissions(user, required)) {
    return null;
  }
  return <>{children}</>;
}
