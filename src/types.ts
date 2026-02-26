export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  customer_id?: number;
  customer_name: string;
  customer_email: string;
  items: OrderItem[];
  total_price: number;
  status: string;
  created_at: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
}
