import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { fetchWordPress } from "@/lib/wordpress";

interface BlogPost {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  slug: string;
  link: string;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

const BlogPreview = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await fetchWordPress<BlogPost>("posts", { per_page: 3 });
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Impossible de charger les articles.");
        console.error("Error fetching blog posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  if (loading) {
    return (
      <>
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <div className="aspect-video bg-muted" />
            <CardContent className="p-6">
              <div className="h-4 bg-muted rounded mb-4" />
              <div className="h-6 bg-muted rounded mb-3" />
              <div className="h-20 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="col-span-3 text-center py-12">
        <p className={error ? "text-destructive" : "text-muted-foreground"}>{error || "Aucun article disponible pour le moment"}</p>
      </div>
    );
  }

  return (
    <>
      {posts.map((post) => {
        const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
        
        return (
          <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow animate-fade-in">
            {featuredImage && (
              <div className="aspect-video overflow-hidden">
                <img
                  src={featuredImage}
                  alt={post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || post.title.rendered}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Calendar size={14} />
                <span>{formatDate(post.date)}</span>
              </div>
              
              <h3 
                className="text-lg font-semibold text-foreground mb-2 line-clamp-2"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
              
              <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                {stripHtml(post.excerpt.rendered)}
              </p>
              
              <Link to={`/blog/${post.slug}`}>
                <Button variant="outline" size="sm" className="w-full group">
                  Lire l'article
                  <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        );
      })}
    </>
  );
};

export default BlogPreview;
