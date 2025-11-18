import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface BlogPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  slug: string;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
    }>;
    author?: Array<{
      name: string;
    }>;
    "wp:term"?: Array<Array<{
      id: number;
      name: string;
      slug: string;
    }>>;
  };
}

interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
}

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://totalementactus.net/wp-json/wp/v2/posts?slug=${slug}&_embed`
        );
        
        if (!response.ok) {
          throw new Error("Article non trouvé");
        }
        
        const data = await response.json();
        if (data.length === 0) {
          throw new Error("Article non trouvé");
        }
        
        setPost(data[0]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Une erreur est survenue");
      } finally {
        setLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://totalementactus.net/wp-json/wp/v2/categories?per_page=10"
        );
        
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    if (slug) {
      fetchArticle();
      fetchCategories();
    }
  }, [slug]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = post?.title.rendered || "";
    
    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Votre commentaire a été envoyé avec succès!");
    setCommentForm({ name: "", email: "", message: "" });
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="mt-20 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="mt-4 text-muted-foreground">Chargement de l'article...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="mt-20 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center py-12">
              <p className="text-destructive mb-4">{error || "Article non trouvé"}</p>
              <Link to="/blog">
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour au blog
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const author = post._embedded?.author?.[0]?.name || "APDC";
  const postCategories = post._embedded?.["wp:term"]?.[0] || [];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="mt-20 py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <Link to="/blog">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au blog
            </Button>
          </Link>
        </div>
      </div>

      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Title */}
              <h1 
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-6 border-b">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{formatDate(post.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>{author}</span>
                </div>
                {postCategories.length > 0 && (
                  <div className="flex items-center gap-2">
                    {postCategories.map((cat) => (
                      <span key={cat.id} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                        {cat.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Featured Image */}
              {featuredImage && (
                <div className="mb-8 rounded-lg overflow-hidden">
                  <img
                    src={featuredImage}
                    alt={post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || post.title.rendered}
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Article Content */}
              <div 
                className="article-content prose prose-lg max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: post.content.rendered }}
              />

              {/* Share Buttons */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Share2 className="h-5 w-5" />
                      Partager cet article
                    </h3>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("facebook")}
                        className="hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("twitter")}
                        className="hover:bg-sky-500 hover:text-white transition-colors"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("linkedin")}
                        className="hover:bg-blue-700 hover:text-white transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleShare("whatsapp")}
                        className="hover:bg-green-600 hover:text-white transition-colors"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Comments Form */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6">Laisser un commentaire</h3>
                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nom *</Label>
                        <Input
                          id="name"
                          value={commentForm.name}
                          onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                          required
                          placeholder="Votre nom"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={commentForm.email}
                          onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                          required
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={commentForm.message}
                        onChange={(e) => setCommentForm({ ...commentForm, message: e.target.value })}
                        required
                        placeholder="Votre commentaire..."
                        rows={5}
                      />
                    </div>
                    <Button type="submit" className="w-full md:w-auto">
                      Envoyer le commentaire
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start space-y-6 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">{/* Using scroll-area component */}
              {/* Contact Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">À Propos</h3>
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">
                      Actions pour la Paix et le Développement Concerté (APDC)
                    </p>
                    <div>
                      <p className="font-medium mb-1">Contact</p>
                      <p className="text-muted-foreground">Email: contact@apdc-ngo.org</p>
                      <p className="text-muted-foreground">Tél: +243 XX XXX XXXX</p>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Adresse</p>
                      <p className="text-muted-foreground">Goma, Nord-Kivu, RDC</p>
                    </div>
                  </div>
                  <Link to="/contact">
                    <Button className="w-full mt-4" variant="outline">
                      Nous contacter
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Categories */}
              {categories.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Catégories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <a
                          key={category.id}
                          href={`https://totalementactus.net/category/${category.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between py-2 px-3 rounded hover:bg-muted transition-colors text-sm"
                        >
                          <span className="text-foreground">{category.name}</span>
                          <span className="text-muted-foreground text-xs">({category.count})</span>
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Donate CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Soutenez notre mission</h3>
                  <p className="text-sm mb-4 opacity-90">
                    Votre don nous aide à continuer nos actions pour la paix et le développement.
                  </p>
                  <Link to="/donate">
                    <Button variant="secondary" className="w-full">
                      Faire un don
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default ArticleDetail;
