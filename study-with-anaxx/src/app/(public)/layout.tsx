import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getNavigation, getSettings, isCurrentUserAdmin } from "@/lib/data";
export default async function PublicLayout({ children }: { children: React.ReactNode }) { const [settings, navigation, isAdmin] = await Promise.all([getSettings(), getNavigation(), isCurrentUserAdmin()]); return <div className="flex min-h-screen flex-col"><Header settings={settings} navigation={navigation} isAdmin={isAdmin}/><main className="flex-1">{children}</main><Footer settings={settings}/></div>; }
