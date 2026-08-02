import { Search } from "lucide-react";
import { ArticleCard } from "@/components/articles/article-card";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { getArticles } from "@/lib/data";
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }){ const { q }=await searchParams; const articles=await getArticles({ query:q, limit:12 }); return <Container className="py-14"><h1 className="text-4xl font-semibold tracking-tight">Search</h1><form className="relative mt-6 max-w-2xl"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"/><Input name="q" defaultValue={q} placeholder="Search title, content, tag, course, or category…" className="pl-11"/></form><p className="mt-3 text-sm text-zinc-500">Instant suggestions are wired for client-side enhancement; server search works now.</p><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map(a=><ArticleCard key={a.id} article={a}/>)}</div></Container>; }
