import Link from "next/link";
import { PageTitle } from "@/components/sections/page-title";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { communityPosts } from "@/data/community";

export default function CommunityPage() {
  const trending = communityPosts.slice().sort((a, b) => b.upvotes - a.upvotes);

  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow="Community"
        title="Submissions and discussions"
        description="User theories, unresolved patterns, and active case threads."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 space-y-3">
          <CardTitle>Recent submissions</CardTitle>
          {communityPosts.map((post) => (
            <div key={post.id} className="rounded-lg border border-border p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="font-medium">{post.title}</p>
                <span className="text-xs text-subtext">{post.createdAt}</span>
              </div>
              <CardDescription>{post.body}</CardDescription>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-subtext">
                <span>▲ {post.upvotes}</span>
                <span>{post.comments} comments</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {post.relatedCaseIds.map((id) => (
                  <Link key={id} href={`/cases/${id}`} className="text-accent hover:underline">{id}</Link>
                ))}
              </div>
            </div>
          ))}
        </Card>

        <Card className="space-y-3">
          <CardTitle>Trending topics</CardTitle>
          {trending.map((post, i) => (
            <div key={post.id} className="rounded-md border border-border bg-mutedPanel p-3">
              <p className="text-xs text-subtext">#{i + 1}</p>
              <p className="font-medium">{post.title}</p>
              <p className="text-xs text-subtext mt-1">{post.upvotes} upvotes</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
