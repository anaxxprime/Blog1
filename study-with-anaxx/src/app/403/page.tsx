import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function Forbidden(){ return <main className="grid min-h-screen place-items-center px-6 text-center"><div><p className="text-sm font-medium text-zinc-500">403</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">Access denied</h1><p className="mt-3 text-zinc-600 dark:text-zinc-400">Only users with the Admin role may access this dashboard.</p><Button asChild className="mt-6"><Link href="/admin/login">Admin login</Link></Button></div></main>; }
