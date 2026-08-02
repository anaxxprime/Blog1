import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
export function Comments({ count }: { count: number }) { return <section className="mt-14"><h2 className="text-2xl font-semibold tracking-tight">Comments ({count})</h2><Card className="mt-5 p-5"><p className="text-sm text-zinc-600 dark:text-zinc-400">Sign in to comment, reply, edit your comments, and like discussions. Supabase Auth powers these permissions in production.</p><div className="mt-4 flex gap-2"><Input placeholder="Join the conversation…" disabled/><Button disabled>Post</Button></div></Card></section>; }
