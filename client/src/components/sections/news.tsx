import { useQuery } from "@tanstack/react-query";
import type { BlogPost } from "@shared/schema";
import { Link } from "wouter";

export default function News() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const { data: featuredPosts } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-primary mb-4">News and Perspectives</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="animate-pulse">
              <div className="h-80 bg-accent rounded-lg mb-4"></div>
            </div>
            <div className="space-y-6">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-4 animate-pulse">
                  <div className="w-32 h-24 bg-accent rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-accent rounded w-3/4"></div>
                    <div className="h-4 bg-accent rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const featuredPost = featuredPosts?.[0];
  const sideArticles = posts?.filter(post => post.id !== featuredPost?.id).slice(0, 2);

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-primary mb-4">News and Perspectives</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Article */}
          {featuredPost && (
            <div className="group cursor-pointer" data-testid={`featured-article-${featuredPost.slug}`}>
              <Link href={`/blog/${featuredPost.slug}`}>
                <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                    <div className="mb-2">
                      <span className="bg-highlight text-secondary px-3 py-1 text-xs font-medium rounded">
                        {featuredPost.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-secondary mb-2">{featuredPost.title}</h3>
                    <p className="text-gray-300 text-sm mb-2">
                      {new Date(featuredPost.publishedAt!).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Side Articles */}
          <div className="space-y-6">
            {sideArticles?.map((article) => (
              <div key={article.id} className="flex gap-4 group cursor-pointer" data-testid={`article-${article.slug}`}>
                <Link href={`/blog/${article.slug}`} className="flex gap-4 w-full">
                  <div className="flex-shrink-0">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-32 h-24 object-cover rounded group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2">
                      <span className="bg-highlight text-secondary px-2 py-1 text-xs font-medium rounded">
                        {article.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium text-primary mb-1 group-hover:text-highlight transition-colors duration-200">
                      {article.title}
                    </h4>
                    <p className="text-sm text-gray-500 mb-1">
                      {new Date(article.publishedAt!).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-sm text-text-gray">{article.excerpt}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
