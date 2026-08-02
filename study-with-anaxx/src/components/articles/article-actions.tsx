"use client";
import { Bookmark, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
export function ArticleActions({ title }: { title: string }) { async function share(){ if(navigator.share) await navigator.share({ title, url: location.href }); else await navigator.clipboard.writeText(location.href); } return <div className="flex flex-wrap gap-2"><Button variant="secondary"><Heart className="h-4 w-4"/> Like</Button><Button variant="secondary"><Bookmark className="h-4 w-4"/> Bookmark</Button><Button variant="outline" onClick={share}><Share2 className="h-4 w-4"/> Share</Button></div>; }
