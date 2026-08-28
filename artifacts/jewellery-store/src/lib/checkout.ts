/**
 * 結帳 —— 把購物車交給 Stripe。
 *
 * 實際的下單和金額計算都在 Supabase 的 create-checkout Edge Function 裡完成：
 * 瀏覽器只送商品 id 和數量，價錢由資料庫自己查，所以在瀏覽器改價錢沒有用。
 * Stripe 的密鑰只存在 Supabase 的 Secrets 裡，不會出現在這個網站的程式碼中。
 */

const SUPABASE_URL = 'https://ezhcfpuhxwncukzktaeh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Bfqp2LmEcHTq38MG-fCfBw_Wc76IiHw';

export type Customer = {
  email: string;
  full_name: string;
  phone?: string;
  address?: string;
  postcode?: string;
  city_state?: string;
};

export type CheckoutItem = {
  id: string;
  qty: number;
  option?: string;
};

type CheckoutResult = {
  url: string;
  order_no: string;
  total_cents: number;
};

/** 建立 Stripe 付款頁，回傳要跳轉過去的網址。 */
export async function startCheckout(
  customer: Customer,
  items: CheckoutItem[],
): Promise<CheckoutResult> {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/create-checkout`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ customer, items }),
  });

  let body: (Partial<CheckoutResult> & { error?: string }) | null = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok || !body?.url) {
    throw new Error(body?.error || 'We could not reach the payment page. Please try again.');
  }
  return body as CheckoutResult;
}

/** 付款完成回到網站時，查這張單付了沒。 */
export async function orderStatus(orderNo: string): Promise<string | null> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/order_status`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_order_no: orderNo }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
