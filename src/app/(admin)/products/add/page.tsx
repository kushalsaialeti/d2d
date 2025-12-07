"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "@/components/admin/image-upload";
import { Minus, Plus, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/constants";
import { useProductStore } from "@/hooks/use-products";
import { motion, AnimatePresence } from "framer-motion";

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Name must be at least 2 characters.",
    }),
    price: z.coerce.number().min(1, {
        message: "Price must be at least 1.",
    }),
    description: z.string().optional(),
    images: z.array(z.string()).min(1, {
        message: "At least one image is required.",
    }),
    variant: z.string().min(1, "Variant is required"),
    category: z.string().min(1, "Category is required"),
    stock: z.number().min(0),
});

const VARIANTS = ["500g", "1kg", "250g", "1L", "500ml", "1 Pack", "12 Pcs"];

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const { addProduct } = useProductStore();

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            price: 0,
            description: "",
            images: [],
            variant: "500g",
            category: "dairy",
            stock: 10,
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            setLoading(true);
            // Simulate API delay
            await new Promise((resolve) => setTimeout(resolve, 800));

            const newProduct = {
                id: Math.random().toString(36).substr(2, 9),
                name: values.name,
                price: values.price,
                description: values.description,
                images: values.images,
                variant: values.variant,
                stock: values.stock,
                category: values.category,
            };

            addProduct(newProduct);
            setShowSuccess(true);
            form.reset({
                name: "",
                price: 0,
                description: "",
                images: [],
                variant: "500g",
                category: "dairy",
                stock: 10,
            });

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 space-y-4 p-8 pt-6 pb-20">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight text-text-head">Add Product</h2>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    <FormField
                        control={form.control}
                        name="images"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Product Images</FormLabel>
                                <FormControl>
                                    <ImageUpload
                                        value={field.value}
                                        disabled={loading}
                                        onChange={(urls) => field.onChange(urls)}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid gap-8 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Product name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price (₹)</FormLabel>
                                    <FormControl>
                                        <Input type="number" disabled={loading} placeholder="9.99" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <div className="flex flex-wrap gap-2">
                                        {CATEGORIES.map((cat) => (
                                            <div
                                                key={cat.id}
                                                onClick={() => field.onChange(cat.id)}
                                                className={`cursor-pointer rounded-full border px-3 py-1 text-sm font-medium transition-colors ${field.value === cat.id
                                                        ? 'bg-brand text-white border-brand'
                                                        : 'bg-white text-gray-700 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {cat.name}
                                            </div>
                                        ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="variant"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Variant</FormLabel>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {VARIANTS.map((v) => (
                                            <Badge
                                                key={v}
                                                variant={field.value === v ? "default" : "outline"}
                                                className="cursor-pointer"
                                                onClick={() => field.onChange(v)}
                                            >
                                                {v}
                                            </Badge>
                                        ))}
                                    </div>
                                    <FormControl>
                                        <Input disabled={loading} placeholder="Custom variant (e.g., 500g)" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="stock"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock Quantity</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-4">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => field.onChange(Math.max(0, field.value - 1))}
                                            >
                                                <Minus className="h-4 w-4" />
                                            </Button>
                                            <span className="w-12 text-center text-lg font-bold">{field.value}</span>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => field.onChange(field.value + 1)}
                                            >
                                                <Plus className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl>
                                    <Textarea disabled={loading} placeholder="Product description" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button disabled={loading} className="w-full md:w-auto" type="submit">
                        {loading ? "Creating..." : "Create Product"}
                    </Button>
                </form>
            </Form>

            {/* Pop-out Success Animation Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: "spring", damping: 12, stiffness: 200 }}
                            className="flex w-[300px] flex-col items-center rounded-2xl bg-white p-6 shadow-2xl"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                                className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600"
                            >
                                <CheckCircle size={40} />
                            </motion.div>
                            <h3 className="mb-2 text-xl font-bold text-gray-800">Added!</h3>
                            <p className="mb-6 text-center text-sm text-gray-500">Your product is now live in the store.</p>
                            <Button
                                className="w-full bg-green-600 hover:bg-green-700"
                                onClick={() => setShowSuccess(false)}
                            >
                                Add Another
                            </Button>
                            <Button
                                variant="link"
                                className="mt-2"
                                onClick={() => router.push('/products')}
                            >
                                View Products
                            </Button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
