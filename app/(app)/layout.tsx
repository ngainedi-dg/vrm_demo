import { AppShell } from "@/components/layout/AppShell";
import { StoreHydrator } from "@/components/providers/StoreHydrator";

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreHydrator>
      <AppShell>{children}</AppShell>
    </StoreHydrator>
  );
}
