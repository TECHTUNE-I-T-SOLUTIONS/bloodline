"use client";

import { use } from "react";
import EditArticleForm from "./EditArticleForm";

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export default function EditArticlePage({ params }: EditArticlePageProps) {
  const { id } = use(params);
  return <EditArticleForm articleId={id} />;
}
