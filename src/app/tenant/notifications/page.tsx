import { tenantNav, tenantScreens } from "@/lib/site-data";
import { PortalScreenView, PortalShell } from "@/components/site/ui";

export default function TenantNotificationsPage() {
  return <PortalShell nav={tenantNav} role="Tenant portal"><PortalScreenView screen={tenantScreens.notifications} /></PortalShell>;
}
