"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ImageUpload } from "@/components/admin/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Minus, Plus, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    price: z.coerce.number().min(1, "Price must be at least 1"),
    description: z.string().optional(),
    imageUrl: z.string().min(1, "Image is required"),
    variant: z.string().min(1, "Variant is required"),
    stock: z.number().min(0),
});

const VARIANTS = ["500g", "1kg", "2L", "500ml", "1L", "Packet"];

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            price: 0,
            description: "",
            imageUrl: "",
            variant: "500g",
            stock: 10,
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            setLoading(true);
            console.log("Submitting:", values);
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));
            alert("Product added successfully!");
            router.push("/admin/dashboard");
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const stock = form.watch("stock");

    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-safe">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center gap-3 bg-white px-4 py-3 shadow-sm">
                <button onClick={() => router.back()} className="p-1">
                    <ChevronLeft size={24} />
                </button>
                <h1 className="text-lg font-bold text-text-head">Add New Product</h1>
            </div>

            <div className="flex-1 p-4">
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Image Upload */}
                    <div className="space-y-2">
                        <Label>Product Image</Label>
                        <ImageUpload
                            value={form.watch("imageUrl")}
                            onChange={(url) => form.setValue("imageUrl", url)}
                        />
                        {form.formState.errors.imageUrl && (
                            <p className="text-xs text-red-500">{form.formState.errors.imageUrl.message}</p>
                        )}
                    </div>

                    {/* Basic Info */}
                    <div className="space-y-4 rounded-lg bg-white p-4 shadow-sm">
                        <div className="space-y-2">
                            <Label>Product Name</Label>
                            <Input placeholder="e.g. Amul Gold Milk" {...form.register("name")} />
                            {form.formState.errors.name && (
                                <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Price (₹)</Label>
                            <Input type="number" placeholder="0" {...form.register("price")} />
                            {form.formState.errors.price && (
                                <p className="text-xs text-red-500">{form.formState.errors.price.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea placeholder="Product details..." {...form.register("description")} />
                        </div>
                    </div>

                    {/* Variants */}
                    <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
                        <Label>Pack Size / Variant</Label>
                        <div className="flex flex-wrap gap-2">
                            {VARIANTS.map((variant) => (
                                <button
                                    key={variant}
                                    type="button"
                                    onClick={() => form.setValue("variant", variant)}
                                    className={cn(
                                        "rounded-full px-4 py-1.5 text-sm font-medium transition-colors border",
                                        form.watch("variant") === variant
                                            ? "bg-brand text-white border-brand"
                                            : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                                    )}
                                >
                                    {variant}
                                </button>
                            ))}
                        </div>
                        {form.formState.errors.variant && (
                            <p className="text-xs text-red-500">{form.formState.errors.variant.message}</p>
                        )}
                    </div>

                    {/* Stock */}
                    <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
                        <Label>Initial Stock</Label>
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => form.setValue("stock", Math.max(0, stock - 10))}
                                className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200"
                            >
                                <Minus size={20} />
                            </button>
                            <div className="min-w-[60px] text-center text-xl font-bold">{stock}</div>
                            <button
                                type="button"
                                onClick={() => form.setValue("stock", stock + 10)}
                                className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200"
                            >
                                <Plus size={20} />
                            </button>
                        </div>
                    </div>

                    <Button type="submit" className="w-full py-6 text-lg" disabled={loading}>
                        {loading ? "Adding..." : "Add Product"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
