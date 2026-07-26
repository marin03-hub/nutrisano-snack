export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  calories: number;
  protein: number;
  tag: string | null;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderPayload {
  customer_name: string;
  customer_email: string;
  shipping_address: string;
  items: { product_id: string; name: string; price: number; quantity: number }[];
  total: number;
}
