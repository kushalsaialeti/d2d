"use client";

import { useParams, useRouter } from "next/navigation";
import { useProductStore } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";
import { useFeedback } from "@/components/ui/feedback-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { getProduct } = useProductStore();
    const { addItem, getItemQuantity, decreaseItem } = useCart();
    const { show } = useFeedback();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const product = getProduct(params.id as string);
    const quantity = product ? getItemQuantity(product.id) : 0;

    if (!product) {
        return <div className="flex h-screen items-center justify-center">Product not found</div>;
    }

    const handleAdd = () => {
        addItem(product);
        if (quantity === 0) show("Added to cart!");
    };

    const handleNextImage = () => {
        if (product.images.length > 1) {
            setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
        }
    };

    const handlePrevImage = () => {
        if (product.images.length > 1) {
            setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
        }
    };

    // Swipe handling
    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };

    return (
        <div className="flex min-h-screen flex-col bg-white pb-24">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-4 pointer-events-none">
                <button
                    onClick={() => router.back()}
                    className="pointer-events-auto rounded-full bg-white/80 p-2 shadow-sm backdrop-blur-sm"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={() => router.push('/cart')}
                    className="pointer-events-auto rounded-full bg-white/80 p-2 shadow-sm backdrop-blur-sm"
                >
                    <ShoppingCart size={24} />
                </button>
            </div>

            {/* Image Gallery */}
            <div className="relative -mt-[72px] h-[350px] w-full bg-gray-100 overflow-hidden">
                <AnimatePresence initial={false} custom={currentImageIndex}>
                    <motion.div
                        key={currentImageIndex}
                        custom={currentImageIndex}
                        variants={{
                            enter: (direction: number) => {
                                return {
                                    x: direction > 0 ? 300 : -300,
                                    opacity: 0
                                };
                            },
                            center: {
                                zIndex: 1,
                                x: 0,
                                opacity: 1
                            },
                            exit: (direction: number) => {
                                return {
                                    zIndex: 0,
                                    x: direction < 0 ? 300 : -300,
                                    opacity: 0
                                };
                            }
                        }}
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 }
                        }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        onDragEnd={(e, { offset, velocity }) => {
                            const swipe = swipePower(offset.x, velocity.x);

                            if (swipe < -swipeConfidenceThreshold) {
                                handleNextImage();
                            } else if (swipe > swipeConfidenceThreshold) {
                                handlePrevImage();
                            }
                        }}
                        className="absolute h-full w-full"
                    >
                        <Image
                            src={product.images?.[currentImageIndex] || 'https://placehold.co/400x400?text=No+Image'}
                            alt={`${product.name} - ${currentImageIndex + 1}`}
                            fill
                            className="object-cover"
                            draggable={false}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Dots */}
                {product.images.length > 1 && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                        {product.images.map((_, idx) => (
                            <div
                                key={idx}
                                onClick={() => setCurrentImageIndex(idx)}
                                className={`h-2 w-2 rounded-full transition-all ${idx === currentImageIndex ? "bg-brand w-4" : "bg-white/50"
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="-mt-6 flex-1 rounded-t-3xl bg-white p-6 shadow-up z-20 relative">
                <div className="mb-4 flex items-start justify-between">
                    <div>
                        <Badge variant="secondary" className="mb-2 capitalize">{product.category}</Badge>
                        <h1 className="text-2xl font-bold text-text-head">{product.name}</h1>
                        <p className="text-gray-500">{product.variant}</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-2xl font-bold text-brand">₹{product.price}</span>
                        {product.stock && product.stock < 10 && (
                            <span className="text-xs text-orange-500 font-medium">Only {product.stock} left!</span>
                        )}
                    </div>
                </div>

                <div className="mb-6 space-y-3">
                    <h3 className="font-semibold text-text-head">Description</h3>
                    <p className="text-sm leading-relaxed text-gray-600">
                        {product.description || "No description available for this product."}
                    </p>
                </div>

                <div className="mb-6 space-y-3">
                    <h3 className="font-semibold text-text-head">Nutritional Info</h3>
                    <div className="grid grid-cols-4 gap-2 text-center">
                        {['Cal', 'Prot', 'Carb', 'Fat'].map((n) => (
                            <div key={n} className="rounded-lg bg-gray-50 p-2">
                                <p className="text-xs text-gray-400">{n}</p>
                                <p className="font-semibold text-gray-700">--</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 pb-safe shadow-lg z-30">
                {quantity === 0 ? (
                    <Button size="lg" className="w-full text-lg" onClick={handleAdd}>
                        Add to Cart - ₹{product.price}
                    </Button>
                ) : (
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex flex-1 items-center justify-between rounded-xl bg-gray-100 p-2">
                            <motion.button whileTap={{ scale: 0.9 }} onClick={() => decreaseItem(product.id)} className="rounded-lg bg-white p-3 shadow-sm">
                                <Minus size={20} />
                            </motion.button>
                            <span className="text-xl font-bold text-gray-800">{quantity}</span>
                            <motion.button whileTap={{ scale: 0.9 }} onClick={handleAdd} className="rounded-lg bg-brand text-white p-3 shadow-sm">
                                <Plus size={20} />
                            </motion.button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
