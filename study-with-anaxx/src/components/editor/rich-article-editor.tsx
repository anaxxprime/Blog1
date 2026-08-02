"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Youtube from "@tiptap/extension-youtube";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import { Button } from "@/components/ui/button";

export function RichArticleEditor({ initialContent = "" }: { initialContent?: string }) {
  const editor = useEditor({ immediatelyRender: false, extensions: [StarterKit, Placeholder.configure({ placeholder: "Write notes, guides, code blocks, callouts, equations…" }), Image, Link.configure({ openOnClick: false }), Youtube, Table.configure({ resizable: true }), TableRow, TableHeader, TableCell], content: initialContent, editorProps: { attributes: { class: "prose prose-zinc max-w-none min-h-[360px] rounded-2xl border border-zinc-200 bg-white p-6 outline-none dark:prose-invert dark:border-zinc-800 dark:bg-zinc-950" } } });
  return <div className="space-y-4"><div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950"><Button type="button" variant="ghost" size="sm" onClick={()=>editor?.chain().focus().toggleHeading({level:2}).run()}>H2</Button><Button type="button" variant="ghost" size="sm" onClick={()=>editor?.chain().focus().toggleBulletList().run()}>List</Button><Button type="button" variant="ghost" size="sm" onClick={()=>editor?.chain().focus().toggleBlockquote().run()}>Quote</Button><Button type="button" variant="ghost" size="sm" onClick={()=>editor?.chain().focus().toggleCodeBlock().run()}>Code</Button><Button type="button" variant="ghost" size="sm" onClick={()=>editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Table</Button></div><EditorContent editor={editor}/><p className="text-xs text-zinc-500">Editor foundation: TipTap, markdown-style shortcuts, media embeds, autosave-ready state hooks, and preview-ready HTML output.</p></div>;
}
