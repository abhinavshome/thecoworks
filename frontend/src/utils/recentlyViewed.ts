export interface RecentlyViewedProperty {
  _id: string;
  title: string;
  slug: string;
  city: string;
  landmark: string;
  image: string;
  rent: string | number;
}

const STORAGE_KEY = "recentlyViewedProperties";
const MAX_ITEMS = 10;

export function addRecentlyViewed(property: RecentlyViewedProperty) {
  if (typeof window === "undefined" || !property?._id) return;

  try {
    const existing = getRecentlyViewed().filter(
      (item) => item._id !== property._id,
    );
    const updated = [property, ...existing].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Error saving recently viewed property:", err);
  }
}

export function getRecentlyViewed(): RecentlyViewedProperty[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Error reading recently viewed properties:", err);
    return [];
  }
}
