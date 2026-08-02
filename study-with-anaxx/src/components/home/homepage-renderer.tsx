import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { ArticleCard } from "@/components/articles/article-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Article, HomepageSection, SiteSettings, Taxonomy } from "@/types/content";

export function HomepageRenderer({ settings, sections, latest, popular, featured, categories }: { settings: SiteSettings; sections: HomepageSection[]; latest: Article[]; popular: Article[]; featured?: Article; categories: Taxonomy[] }) {
  return <>{sections.filter(s=>s.visible).sort((a,b)=>a.order-b.order).map((section) => {
    if (section.type === "hero") return <section key={section.id} className="relative overflow-hidden py-16 sm:py-24"><div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_10%,rgba(99,91,255,.18),transparent_35%),radial-gradient(circle_at_90%_20%,rgba(14,165,233,.14),transparent_30%)]"/><div className="mx-auto max-w-4xl text-center"><Badge className="mb-5"><Sparkles className="mr-1 h-3.5 w-3.5"/> Premium educational publishing</Badge><h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{settings.heroTitle}</h1><p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-zinc-600 dark:text-zinc-400">{settings.heroSubtitle}</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button asChild size="lg"><Link href="/search">Explore resources <ArrowRight className="h-4 w-4"/></Link></Button><Button asChild size="lg" variant="secondary"><Link href="/categories">Browse categories</Link></Button></div></div></section>;
    if (section.type === "featured" && featured) return <Section key={section.id} title={section.title}><div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><ArticleCard article={featured} priority/><Card className="p-6"><BookOpen className="h-8 w-8"/><h3 className="mt-4 text-2xl font-semibold tracking-tight">Organized by faculty, department, level, and course.</h3><p className="mt-3 text-zinc-600 dark:text-zinc-400">Version 1 stores academic structure in normalized tables so Study with Anaxx can grow into a multi-author resource library.</p><div className="mt-6 flex flex-wrap gap-2">{[featured.faculty?.name, featured.department?.name, featured.level?.name, featured.course?.name].filter(Boolean).map(x=><Badge key={x}>{x}</Badge>)}</div></Card></div></Section>;
    if (section.type === "latest") return <Section key={section.id} title={section.title} subtitle={section.subtitle}><ArticleGrid articles={latest}/></Section>;
    if (section.type === "popular") return <Section key={section.id} title={section.title} subtitle={section.subtitle}><ArticleGrid articles={popular}/></Section>;
    if (section.type === "categories") return <Section key={section.id} title={section.title} subtitle={section.subtitle}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map(c=><Link key={c.id} href={`/categories/${c.slug}`}><Card className="h-full p-5 transition hover:-translate-y-1 hover:shadow-lg"><h3 className="font-semibold">{c.name}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{c.description}</p></Card></Link>)}</div></Section>;
    if (section.type === "notes") return <Section key={section.id} title={section.title} subtitle={section.subtitle}><ArticleGrid articles={latest.slice(0,3)}/></Section>;
    return null;
  })}</>;
}
function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) { return <section className="py-10 sm:py-14"><div className="mb-7 flex items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>{subtitle && <p className="mt-2 text-zinc-600 dark:text-zinc-400">{subtitle}</p>}</div></div>{children}</section>; }
function ArticleGrid({ articles }: { articles: Article[] }) { return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map(a=><ArticleCard key={a.id} article={a}/>)}</div>; }
