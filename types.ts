export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  minOrder: number;
  image: string;
  description: string;
  fabric: string;
  origin: string;
}

export interface NavItem {
  label: string;
  id: string;
}

export interface CartItem extends Product {
  quantity: number;
}
