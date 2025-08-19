import { type User, type InsertUser, type Category, type InsertCategory, type Product, type InsertProduct, type BlogPost, type InsertBlogPost, type Review, type InsertReview } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getProducts(): Promise<Product[]>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getNewProducts(limit?: number): Promise<Product[]>;
  getPopularProducts(limit?: number): Promise<Product[]>;
  getFeaturedProducts(limit?: number): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPosts(limit?: number): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  
  getReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private blogPosts: Map<string, BlogPost>;
  private reviews: Map<string, Review>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.blogPosts = new Map();
    this.reviews = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData: InsertCategory[] = [
      {
        name: "Men's Watches",
        slug: "mens-watches",
        description: "Luxury timepieces for men",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
      },
      {
        name: "Women's Watches",
        slug: "womens-watches", 
        description: "Elegant watches for women",
        image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600"
      },
      {
        name: "Pre-Owned Watches",
        slug: "pre-owned-watches",
        description: "Certified pre-owned luxury watches",
        image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600"
      },
      {
        name: "Pocket Watches",
        slug: "pocket-watches",
        description: "Classic vintage pocket watches",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600"
      }
    ];

    categoriesData.forEach(async (cat) => {
      await this.createCategory(cat);
    });

    // Seed products
    const productsData: InsertProduct[] = [
      {
        name: "Vintage Gold Wristwatch",
        slug: "vintage-gold-wristwatch",
        brand: "RADIANT",
        description: "Classic vintage design with gold accents",
        price: 19900,
        originalPrice: 22000,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400",
        categoryId: "1",
        isNew: true,
        isFeatured: true
      },
      {
        name: "Heritage Automatic Watch",
        slug: "heritage-automatic-watch",
        brand: "LIGNESS",
        description: "Premium automatic movement timepiece",
        price: 8600,
        image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=400",
        categoryId: "1",
        isNew: true
      },
      {
        name: "Patek Philippe Nautilus",
        slug: "patek-philippe-nautilus",
        brand: "ARINETE",
        description: "Luxury sport watch with blue dial",
        price: 7500,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400",
        categoryId: "1",
        isNew: true
      },
      {
        name: "Audemars Piguet Royal",
        slug: "audemars-piguet-royal",
        brand: "COSTA",
        description: "Iconic luxury sports watch",
        price: 8900,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400",
        categoryId: "1",
        isNew: true
      },
      {
        name: "Luxury Heritage Automatic Steel",
        slug: "luxury-heritage-automatic-steel",
        brand: "COSTA",
        description: "Premium steel automatic chronograph",
        price: 17800,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        categoryId: "1",
        isPopular: true
      },
      {
        name: "Eternal Classic Timepiece",
        slug: "eternal-classic-timepiece",
        brand: "JAMIROQUAI",
        description: "Timeless design with leather strap",
        price: 7800,
        image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400",
        categoryId: "1",
        isPopular: true
      },
      {
        name: "Precision Elite Chronograph",
        slug: "precision-elite-chronograph",
        brand: "ARINETE",
        description: "High-precision chronograph movement",
        price: 16800,
        originalPrice: 19200,
        image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400",
        categoryId: "1",
        isPopular: true
      },
      {
        name: "Tag Heuer Carrera Chrono",
        slug: "tag-heuer-carrera-chrono",
        brand: "LIGNESS",
        description: "Racing-inspired chronograph watch",
        price: 18900,
        originalPrice: 19600,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
        categoryId: "1",
        isPopular: true
      }
    ];

    productsData.forEach(async (product) => {
      await this.createProduct(product);
    });

    // Seed blog posts
    const blogPostsData: InsertBlogPost[] = [
      {
        title: "The Best Watches for Every Occasion",
        slug: "best-watches-every-occasion",
        excerpt: "Lorem Ipsum is simply dummy text of the printing and typesetting",
        content: "Detailed guide on choosing the perfect watch for different occasions...",
        image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800",
        category: "Watches",
        isFeatured: true
      },
      {
        title: "Eye on Style: Glasses and Fashion",
        slug: "eye-on-style-glasses-fashion",
        excerpt: "Lorem Ipsum is simply dummy text of the printing and typesetting",
        content: "Exploring the intersection of eyewear and fashion trends...",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        category: "News Watches"
      },
      {
        title: "Top Luxury Watch Brands You Should Know",
        slug: "top-luxury-watch-brands",
        excerpt: "Lorem Ipsum is simply dummy text of the printing and typesetting",
        content: "Comprehensive guide to the most prestigious watch manufacturers...",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=300",
        category: "Watches"
      }
    ];

    blogPostsData.forEach(async (post) => {
      await this.createBlogPost(post);
    });

    // Seed reviews
    const reviewsData: InsertReview[] = [
      {
        customerName: "Kristin Watson",
        customerTitle: "Teacher",
        content: "I've been a customer at Zenny for over five years, and they never disappoint! The selection of frames is fantastic, catering to all ages and preferences. The staff is always friendly and knowledgeable, helping me choose the perfect pair of glasses every time. The quality of the lenses and frames is top-notch, and I love that they offer a virtual try-on feature on their website.",
        rating: 5
      },
      {
        customerName: "David B.",
        customerTitle: "Civil Engineer",
        content: "I had an excellent experience with Zenny. The in-store eye exam was thorough, and the optometrist provided helpful recommendations for my new glasses. I chose a pair of designer frames that I absolutely love. The staff was friendly and knowledgeable, making the entire process smooth and enjoyable. My glasses were ready faster than expected, and the quality is top-notch. I'll definitely be back for my next pair.",
        rating: 5
      },
      {
        customerName: "Mary Jane",
        customerTitle: "Marketing Manager",
        content: "As someone who prefers online shopping, Zenny made the process seamless and enjoyable. Their website is easy to navigate, and the virtual try-on tool helped me find the perfect frames without leaving my home. The ordering process was straightforward and my glasses arrived promptly and well-packaged. The quality is excellent, and they fit perfectly.",
        rating: 5
      }
    ];

    reviewsData.forEach(async (review) => {
      await this.createReview(review);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.categoryId === categoryId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getNewProducts(limit: number = 4): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.isNew)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
      .slice(0, limit);
  }

  async getPopularProducts(limit: number = 4): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.isPopular)
      .slice(0, limit);
  }

  async getFeaturedProducts(limit: number = 4): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.isFeatured)
      .slice(0, limit);
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(product => product.slug === slug);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime()
    );
  }

  async getFeaturedBlogPosts(limit: number = 3): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.isFeatured)
      .slice(0, limit);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = { 
      ...insertBlogPost, 
      id, 
      publishedAt: new Date() 
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id, 
      createdAt: new Date() 
    };
    this.reviews.set(id, review);
    return review;
  }
}

export const storage = new MemStorage();
