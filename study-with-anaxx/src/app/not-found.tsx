import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound(){ return <main className="grid min-h-screen place-items-center px-6 text-center"><div><p className="text-sm font-medium text-zinc-500">404</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1><p className="mt-3 text-zinc-600 dark:text-zinc-400">The study resource you are looking for may have moved.</p><Button asChild className="mt-6"><Link href="/">Go home</Link></Button></div></main>; }
