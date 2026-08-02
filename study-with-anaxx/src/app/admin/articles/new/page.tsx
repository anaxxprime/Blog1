import { RichArticleEditor } from "@/components/editor/rich-article-editor";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
export default function NewArticlePage(){ return <div><div className="flex justify-between gap-4"><div><h1 className="text-3xl font-semibold tracking-tight">New article</h1><p className="mt-1 text-zinc-600 dark:text-zinc-400">Rich editor with draft autosave and preview-ready output.</p></div><div className="flex gap-2"><Button variant="secondary">Preview</Button><Button>Publish</Button></div></div><Card className="mt-8 p-6"><div className="mb-5 grid gap-4 md:grid-cols-2"><Input placeholder="Article title"/><Input placeholder="SEO slug"/><Input placeholder="Subtitle"/><Input placeholder="Excerpt"/></div><RichArticleEditor/></Card></div>; }
