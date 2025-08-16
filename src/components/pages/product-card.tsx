"use client";
import { ProductsType, ProductType } from "@/types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { ChangeEvent, useState } from "react";

interface ProductCardProps {
  product: ProductType;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  });
  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes((prev) => ({ ...prev, [type]: value }));
  };
  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      <Link href={`/product/${product.id}`}>
        <div className="aspect-[2/3] relative">
          <Image
            src={product.images[productTypes.color]}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition  duration-300"
          />
        </div>
      </Link>
      {/* Product Detail */}
      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        {/* Product Types */}
        <div className="flex items-center gap-4 text-xs">
          {/* Size */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select
              name="size"
              id="size"
              className="ring ring-gray-300 rounded px-2 py-1 "
              onSelect={(e: ChangeEvent<HTMLSelectElement>) =>
                handleProductType({ type: "size", value: e.target.value })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          {/* Color */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex item-center gap-2">
              {product.colors.map((color) => (
                <div
                  className={`cursor-pointer  border-1 rounded-full p-[1px]
                ${
                  color === productTypes.color
                    ? "border-gray-400"
                    : "border-gray-200"
                }
                `}
                  key={color}
                >
                  <div
                    onClick={() =>
                      handleProductType({
                        type: "color",
                        value: color,
                      })
                    }
                    className="size-[1rem] rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Price and Add to cart button */}
        <div className="flex justify-between items-center">
          <p className="font-medium">${product.price.toFixed(2)}</p>
          <button className="ring ring-gray-200 px-3 py-2 text-sm cursor-pointer hover:text-white hover:bg-black shadow-lg rounded flex gap-2 items-center transition-all duration-300">
            <ShoppingCart className="size-4" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
