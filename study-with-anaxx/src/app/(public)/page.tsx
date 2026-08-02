import { Container } from "@/components/layout/container";
import { HomepageRenderer } from "@/components/home/homepage-renderer";
import { getArticles, getCategories, getHomepageSections, getSettings } from "@/lib/data";
export default async function HomePage() { const [settings, sections, latest, popular, featured, categories] = await Promise.all([getSettings(), getHomepageSections(), getArticles({ sort: "latest", limit: 6 }), getArticles({ sort: "popular", limit: 6 }), getArticles({ featured: true, limit: 1 }), getCategories()]); return <Container><HomepageRenderer settings={settings} sections={sections} latest={latest} popular={popular} featured={featured[0]} categories={categories}/></Container>; }
