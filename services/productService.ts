import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit as firestoreLimit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { getDb } from "@/lib/firebase/config";
import type {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from "@/types/product";

const PRODUCTS_COLLECTION = "products";

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return new Date().toISOString();
}

function mapDocToProduct(
  docId: string,
  data: Record<string, unknown>
): Product {
  return {
    product_id:
      typeof data.product_id === "string" ? data.product_id : docId,
    title: String(data.title ?? ""),
    category: String(data.category ?? ""),
    compatible_bikes:
      typeof data.compatible_bikes === "string" ? data.compatible_bikes : null,
    price: Number(data.price ?? 0),
    stock_quantity: Number(data.stock_quantity ?? 0),
    created_at: toIsoString(data.created_at),
    updated_at: toIsoString(data.updated_at),
  };
}

/** READ (List): Fetch products ordered by newest first */
export async function getProducts(maxResults?: number): Promise<Product[]> {
  const db = getDb();
  const productsRef = collection(db, PRODUCTS_COLLECTION);
  const q = maxResults
    ? query(
        productsRef,
        orderBy("created_at", "desc"),
        firestoreLimit(maxResults)
      )
    : query(productsRef, orderBy("created_at", "desc"));

  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) =>
    mapDocToProduct(item.id, item.data() as Record<string, unknown>)
  );
}

/** READ (Single): Fetch one product by product_id */
export async function getProductById(
  productId: string
): Promise<Product | null> {
  const db = getDb();
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    return null;
  }

  return mapDocToProduct(
    snapshot.id,
    snapshot.data() as Record<string, unknown>
  );
}

/** CREATE: Insert a new product document with a UUID product_id */
export async function createProduct(
  input: CreateProductInput
): Promise<Product> {
  const db = getDb();
  const productId = crypto.randomUUID();
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  const nowIso = new Date().toISOString();

  const normalizedPrice = Number(Number(input.price).toFixed(2));
  const normalizedStock = Math.max(0, Math.trunc(input.stock_quantity ?? 0));
  const normalizedBikes = input.compatible_bikes?.trim() || null;

  await setDoc(docRef, {
    product_id: productId,
    title: input.title.trim(),
    category: input.category.trim(),
    compatible_bikes: normalizedBikes,
    price: normalizedPrice,
    stock_quantity: normalizedStock,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });

  return {
    product_id: productId,
    title: input.title.trim(),
    category: input.category.trim(),
    compatible_bikes: normalizedBikes,
    price: normalizedPrice,
    stock_quantity: normalizedStock,
    created_at: nowIso,
    updated_at: nowIso,
  };
}

/** UPDATE: Partially update an existing product and refresh updated_at */
export async function updateProduct(
  productId: string,
  input: UpdateProductInput
): Promise<Product | null> {
  const db = getDb();
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);

  const updates: Record<string, unknown> = {
    updated_at: serverTimestamp(),
  };

  if (input.title !== undefined) {
    updates.title = input.title.trim();
  }
  if (input.category !== undefined) {
    updates.category = input.category.trim();
  }
  if (input.compatible_bikes !== undefined) {
    updates.compatible_bikes = input.compatible_bikes?.trim() || null;
  }
  if (input.price !== undefined) {
    updates.price = Number(Number(input.price).toFixed(2));
  }
  if (input.stock_quantity !== undefined) {
    updates.stock_quantity = Math.max(0, Math.trunc(input.stock_quantity));
  }

  await updateDoc(docRef, updates);
  return getProductById(productId);
}

/** DELETE: Remove a product document by product_id */
export async function deleteProduct(productId: string): Promise<void> {
  const db = getDb();
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  await deleteDoc(docRef);
}
