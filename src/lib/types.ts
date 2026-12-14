export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category_id: string | null;
  author_id: string | null;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: Category | null;
  author?: { id: string; email: string } | null;
}

export interface Comment {
  id: string;
  article_id: string;
  user_id: string | null;
  name: string;
  body: string;
  created_at: string;
}

export interface Like {
  id: string;
  article_id: string;
  user_id: string;
  created_at: string;
}

export interface DbClient {
  from: (table: string) => any;
}
