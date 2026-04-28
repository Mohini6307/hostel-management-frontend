import { ownerNav, ownerScreens } from "@/lib/site-data";
import { PortalScreenView, PortalShell } from "@/components/site/ui";

export default function OwnerRoomsPage() {
  return <PortalShell nav={ownerNav} role="Hostel owner portal"><PortalScreenView screen={ownerScreens.rooms} /></PortalShell>;
}
