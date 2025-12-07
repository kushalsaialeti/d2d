"use client";

import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/hooks/use-cart";
import { useFeedback } from "@/components/ui/feedback-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { items, addItem, decreaseItem } = useCart();
    const { show } = useFeedback();

    const cartItem = items.find((item) => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const isLowStock = product.stock && product.stock < 10;
    const isInStock = product.stock && product.stock > 0;

    const handleAdd = () => {
        addItem(product);
        if (quantity === 0) show("Added to cart!");
    };

    return (
        <Card className="w-full overflow-hidden border-none shadow-md">
            <div className="relative h-40 w-full bg-gray-100">
                <Image
                    src={product.images?.[0] || 'https://placehold.co/400x400?text=No+Image'}
                    alt={product.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-2 left-2">
                    {isLowStock && <Badge variant="warning">Low Stock</Badge>}
                    {!isLowStock && isInStock && <Badge variant="success">In Stock</Badge>}
                    {!isInStock && <Badge variant="destructive">Out of Stock</Badge>}
                </div>
            </div>
            <CardContent className="p-3">
                <h3 className="font-semibold text-text-head truncate">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.variant}</p>
                <p className="mt-1 font-bold text-brand">₹{product.price}</p>
            </CardContent>
            <CardFooter className="p-3 pt-0">
                {quantity === 0 ? (
                    <Button
                        className="w-full bg-white text-success border border-success hover:bg-success/10"
                        onClick={handleAdd}
                        disabled={!isInStock}
                    >
                        Add
                    </Button>
                ) : (
                    <div className="flex w-full items-center justify-between rounded-md bg-success px-2 py-1 text-white">
                        <button
                            onClick={() => decreaseItem(product.id)}
                            className="p-1 hover:bg-white/20 rounded"
                        >
                            <Minus size={16} />
                        </button>
                        <span className="font-bold">{quantity}</span>
                        <button
                            onClick={handleAdd}
                            className="p-1 hover:bg-white/20 rounded"
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}
