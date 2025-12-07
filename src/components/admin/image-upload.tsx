"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { CldUploadWidget } from "next-cloudinary";

interface ImageUploadProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export const ImageUpload = ({
  value = [],
  onChange,
  disabled,
}: ImageUploadProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onUpload = (result: any) => {
    onChange([...value, result.info.secure_url]);
  };

  const handleRemove = (url: string) => {
    onChange(value.filter((current) => current !== url));
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="mb-4 flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {value.map((url) => (
          <div key={url} className="relative h-[200px] w-full overflow-hidden rounded-md">
            <div className="absolute right-2 top-2 z-10">
              <Button
                type="button"
                onClick={() => handleRemove(url)}
                variant="destructive"
                size="icon"
                disabled={disabled}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Image fill className="object-cover" alt="Image" src={url} />
          </div>
        ))}
        <CldUploadWidget 
            onSuccess={onUpload} 
            uploadPreset="villagemart_preset"
            options={{
                multiple: true,
                maxFiles: 5,
            }}
        >
          {({ open }) => {
            const onClick = () => {
              open();
            };

            return (
              <Button
                type="button"
                disabled={disabled}
                variant="secondary"
                onClick={onClick}
                className="flex h-[200px] w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100"
              >
                <ImagePlus className="h-8 w-8 text-gray-500" />
                <div className="text-center">
                    <p className="text-sm font-semibold text-gray-500">Upload Images</p>
                    <p className="text-xs text-gray-400">Cloudinary</p>
                </div>
              </Button>
            );
          }}
        </CldUploadWidget>
      </div>
    </div>
  );
};
