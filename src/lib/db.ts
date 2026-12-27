import { supabase } from "./supabase";
import type { ProductItem } from "../data/catalog";

export interface OrderInput {
  id: string;
  customerName: string;
  phone: string;
  pincode: string;
  addressLine: string;
  paymentMode: "COD" | "UPI_GATEWAY";
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  items: {
    productId: string;
    productName: string;
    unitPriceInr: number;
    qty: number;
  }[];
}

// 1. Fetch active products from Supabase
export async function fetchProductsFromDb(): Promise<ProductItem[] | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return null;

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    priceInr: row.price_inr,
    tag: row.tag || "NEW",
    imageUrl: row.image_url,
    fallbackUrl: row.fallback_url || row.image_url,
    gallery: Array.isArray(row.gallery) ? row.gallery : undefined,
    colors: Array.isArray(row.colors) ? row.colors : undefined,
  })) as ProductItem[];
}

// 2. Save a new order + its items into Supabase
export async function createOrderInDb(order: OrderInput): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: "Supabase not configured" };

  const { error: orderError } = await supabase.from("orders").insert({
    id: order.id,
    customer_name: order.customerName,
    phone: order.phone,
    pincode: order.pincode,
    address_line: order.addressLine,
    payment_mode: order.paymentMode,
    payment_status: "pending",
    order_status: "Confirmed",
    subtotal_inr: order.subtotalInr,
    shipping_inr: order.shippingInr,
    total_inr: order.totalInr,
  });

  if (orderError) return { ok: false, error: orderError.message };

  if (order.items.length > 0) {
    const { error: itemsError } = await supabase.from("order_items").insert(
      order.items.map((item) => ({
        order_id: order.id,
        product_id: item.productId,
        product_name: item.productName,
        unit_price_inr: item.unitPriceInr,
        qty: item.qty,
      }))
    );
    if (itemsError) return { ok: false, error: itemsError.message };
  }

  return { ok: true };
}

// 3. Log user activity / analytics event
export async function logAnalyticsEvent(payload: {
  sessionId: string;
  eventName: "page_view" | "view_product" | "add_to_cart" | "purchase";
  routePath?: string;
  productId?: string;
  durationSec?: number;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  if (!supabase) return;

  await supabase.from("analytics_events").insert({
    session_id: payload.sessionId,
    event_name: payload.eventName,
    route_path: payload.routePath || window.location.pathname,
    product_id: payload.productId || null,
    duration_sec: payload.durationSec || 0,
    metadata: payload.metadata || {},
  });
}

// 4. Save newsletter email
export async function subscribeNewsletter(email: string): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: "Supabase not configured" };

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: email.trim().toLowerCase() });

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}