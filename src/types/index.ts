// Common types used across the frontend

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'customer';
    avatar?: string;
    phone?: string;
    addresses: Address[];
}

export interface Address {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
}

export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription?: string;
    price: number;
    comparePrice?: number;
    images: string[];
    category: Category;
    stock: number;
    sku: string;
    featured: boolean;
    isActive: boolean;
    tags: string[];
    ratings: number;
    numReviews: number;
}

export interface Category {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    parent?: Category;
    isActive: boolean;
    order: number;
}

export interface OrderItem {
    product: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
}

export interface Order {
    _id: string;
    user: User | string;
    items: OrderItem[];
    shippingAddress: Address;
    paymentMethod: string;
    paymentResult?: {
        razorpayOrderId: string;
        razorpayPaymentId: string;
        razorpaySignature: string;
        status: string;
    };
    itemsPrice: number;
    shippingPrice: number;
    taxPrice: number;
    totalPrice: number;
    discountAmount: number;
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
    trackingNumber?: string;
    isPaid: boolean;
    paidAt?: string;
    deliveredAt?: string;
    createdAt: string;
}

export interface Review {
    _id: string;
    user: { name: string; avatar?: string };
    product: string;
    rating: number;
    title: string;
    comment: string;
    isApproved: boolean;
    createdAt: string;
}

export interface Coupon {
    _id: string;
    code: string;
    discountType: 'percent' | 'fixed';
    discountValue: number;
    minPurchase: number;
    maxUses: number;
    usedCount: number;
    expiresAt: string;
    isActive: boolean;
}

export interface CMSBlock {
    _id: string;
    key: string;
    title: string;
    content: Record<string, any>;
    images: string[];
    isActive: boolean;
    order: number;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
        ogImage?: string;
    };
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export interface DashboardStats {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    recentOrders: Order[];
    lowStockProducts: Product[];
}
