import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { getCategories } from "@/lib/data";
export default async function CategoriesPage(){ const categories=await getCategories(); return <Container className="py-14"><h1 className="text-4xl font-semibold tracking-tight">Categories</h1><p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">Browse study resources by topic, then refine by faculty, department, level, course, and tags.</p><div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{categories.map(c=><Link key={c.id} href={`/categories/${c.slug}`}><Card className="h-full p-6 transition hover:-translate-y-1 hover:shadow-lg"><h2 className="font-semibold">{c.name}</h2><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{c.description}</p></Card></Link>)}</div></Container>; }
