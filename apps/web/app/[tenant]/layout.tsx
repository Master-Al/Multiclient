import { TenantShell } from '../../src/components/layout/tenant-shell';

export default function TenantLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { tenant: string };
}) {
  return <TenantShell tenant={params.tenant}>{children}</TenantShell>;
}
