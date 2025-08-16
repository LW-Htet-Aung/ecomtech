import Categories from "./categories";
import ProductCard from "./product-card";
import { products } from "@/constants/data";
import Link from "next/link";

interface ProductListProps {
  category: string;
}

const ProductList = ({ category }: ProductListProps) => {
  return (
    <div className="w-full">
      <Categories />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Link
        className="block mt-12  text-sm text-gray-500 border rounded-md hover:bg-black hover:text-white w-fit mx-auto transition-all px-4 py-2"
        href={category ? `/products?category=${category}` : "/products"}
      >
        View all products
      </Link>
    </div>
  );
};

export default ProductList;
