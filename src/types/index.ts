export interface Product {
    id: string;
    name: string;
    price: number;
    images: string[];
    variant: string;
    category?: string;
    description?: string;
    stock?: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'confirmed' | 'delivered';
    date: string;
}
