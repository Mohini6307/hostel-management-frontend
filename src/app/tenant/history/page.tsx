import { tenantNav, tenantScreens } from "@/lib/site-data";
import { PortalScreenView, PortalShell } from "@/components/site/ui";

export default function TenantHistoryPage() {
  return <PortalShell nav={tenantNav} role="Tenant portal"><PortalScreenView screen={tenantScreens.history} /></PortalShell>;
}
