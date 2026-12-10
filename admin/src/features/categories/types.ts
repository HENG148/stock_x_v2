export interface Category {
  id: string;
  parentId: string | null;
  name: string;
  slug: string;
  imageUrl: string | null;
  createdAt: string;
}