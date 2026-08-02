import Image from "next/image";
import Link from "next/link";
import { Bookmark, Clock, Eye, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate, formatNumber } from "@/lib/utils";
import type { Article } from "@/types/content";

export function ArticleCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return <Link href={`/articles/${article.slug}`} className="group block focus:outline-none focus-visible:ring-4 focus-visible:ring-zinc-300 rounded-[1.35rem]">
    <Card className="overflow-hidden transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-zinc-950/[0.08] dark:group-hover:shadow-black/30">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900">{article.coverImage ? <Image src={article.coverImage} alt="" fill priority={priority} sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105"/> : null}{article.featured && <Badge className="absolute left-4 top-4 bg-white/85 backdrop-blur dark:bg-zinc-950/85">Featured</Badge>}</div>
      <div className="p-5"><div className="mb-3 flex flex-wrap gap-2">{article.category && <Badge>{article.category.name}</Badge>}{article.course && <Badge>{article.course.name}</Badge>}</div><h3 className="line-clamp-2 text-lg font-semibold tracking-tight">{article.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{article.excerpt}</p><div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500"><span>{article.author.name}</span><span>{formatDate(article.publishedAt)}</span><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5"/>{article.readingTime} min</span><span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5"/>{formatNumber(article.views)}</span><span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5"/>{article.commentsCount}</span><span className="inline-flex items-center gap-1"><Bookmark className="h-3.5 w-3.5"/>{formatNumber(article.bookmarks)}</span></div></div>
    </Card>
  </Link>;
}
