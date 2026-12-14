import type { SupabaseClient } from "@supabase/supabase-js";
import type { Article, Category, Comment, Like } from "./types";

export type DbClient = SupabaseClient<any>;

/* ------------------------------ categories ------------------------------ */

export async function getCategories(supabase: DbClient): Promise<Category[]> {
  const { data, error } = await supabase.from("categories").select("*").order("name");
  if (error) throw error;
  return (data ?? []) as Category[];
}

/* ------------------------------ articles -------------------------------- */

export async function getPublishedArticles(supabase: DbClient): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*, category:categories(id, name, slug), author:admin_profiles(id, email)")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as Article[];
}

export async function getAllArticles(supabase: DbClient): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*, category:categories(id, name, slug), author:admin_profiles(id, email)")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as Article[];
}

export async function getArticleBySlug(supabase: DbClient, slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select("*, category:categories(id, name, slug), author:admin_profiles(id, email)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw error;
  return (data ?? null) as unknown as Article | null;
}

export async function getRelatedArticles(supabase: DbClient, article: Article, limit = 3): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*, category:categories(id, name, slug), author:admin_profiles(id, email)")
    .eq("status", "published")
    .neq("slug", article.slug)
    .order("published_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  const others = ((data ?? []) as unknown as Article[]).filter((a) => a.id !== article.id);
  if (article.category) {
    const same = others.filter((a) => a.category?.id === article.category?.id);
    return [...same, ...others.filter((a) => !same.includes(a))].slice(0, limit);
  }
  return others.slice(0, limit);
}

/* ------------------------------ comments ------------------------------- */

export async function getCommentsForArticle(supabase: DbClient, articleId: string): Promise<Comment[]> {
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("article_id", articleId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Comment[];
}

export async function getAllComments(supabase: DbClient): Promise<Comment[]> {
  const { data, error } = await supabase.from("comments").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Comment[];
}

/* ------------------------------- likes --------------------------------- */

export async function getLikeCount(supabase: DbClient, articleId: string): Promise<number> {
  const { count, error } = await supabase
    .from("likes")
    .select("id", { count: "exact", head: true })
    .eq("article_id", articleId);
  if (error) throw error;
  return count ?? 0;
}

export async function hasUserLiked(supabase: DbClient, articleId: string, userId: string): Promise<boolean> {
  const { data } = await supabase.from("likes").select("id").eq("article_id", articleId).eq("user_id", userId).maybeSingle();
  return Boolean(data);
}

/* ------------------------------- admin --------------------------------- */

export async function createArticle(supabase: DbClient, payload: Omit<Article, "id" | "created_at" | "updated_at">): Promise<Article> {
  const { data, error } = await supabase.from("articles").insert(payload).select("*").single();
  if (error) throw error;
  return data as Article;
}

export async function updateArticle(supabase: DbClient, id: string, values: Partial<Article>): Promise<Article> {
  const { data, error } = await supabase.from("articles").update(values).eq("id", id).select("*").single();
  if (error) throw error;
  return data as Article;
}

export async function deleteArticle(supabase: DbClient, id: string) {
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;
}

export async function upsertCategory(supabase: DbClient, values: Partial<Category> & { name: string }): Promise<Category> {
  if (values.id) {
    const { data, error } = await supabase.from("categories").update(values).eq("id", values.id).select("*").single();
    if (error) throw error;
    return data as Category;
  }
  const { data, error } = await supabase.from("categories").insert(values).select("*").single();
  if (error) throw error;
  return data as Category;
}

export async function deleteCategory(supabase: DbClient, id: string) {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}

export async function deleteComment(supabase: DbClient, id: string) {
  const { error } = await supabase.from("comments").delete().eq("id", id);
  if (error) throw error;
}
