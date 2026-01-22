import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "../components/products/ProductCard";

// منتجات RoseTouch ثابتة مؤقتاً
const allProducts = [
  { id: 1, name: "Rouge à lèvres RoseTouch", price: 120, category: "شفاه", image: "/images/lipstick.jpg" },
  { id: 2, name: "Fond de teint naturel", price: 180, category: "وجه", image: "/images/foundation.jpg" },
  { id: 3, name: "Palette Eyeshadow", price: 220, category: "عيون", image: "/images/eyeshadow.jpg" },
  { id: 4, name: "Blush Powder", price: 90, category: "وجه", image: "/images/blush.jpg" },
  { id: 5, name: "Mascara Volume", price: 150, category: "عيون", image: "/images/mascara.jpg" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const categories = ["الكل", "شفاه", "وجه", "عيون", "أدوات مكياج"];

  // تحميل المنتجات حسب الفئة
  const loadProducts = useCallback(() => {
    setIsLoading(true);

    setTimeout(() => { // Simulate async loading
      if (selectedCategory === "الكل") {
        setProducts(allProducts);
      } else {
        setProducts(allProducts.filter((p) => p.category === selectedCategory));
      }
      setIsLoading(false);
    }, 500);
  }, [selectedCategory]);

  // قراءة فئة من URL مرة واحدة
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get("category");
    if (categoryParam) setSelectedCategory(categoryParam);
  }, []);

  // تحميل المنتجات كل مرة تتغير الفئة
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <div className="min-h-screen bg-pink-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-pink-600 mb-2">جميع منتجات RoseTouch</h1>
          <p className="text-gray-600">تصفح مجموعتنا الكاملة من منتجات المكياج</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8 overflow-x-auto">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="bg-white">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="data-[state=active]:bg-pink-500 data-[state=active]:text-white"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-4 space-y-4 animate-pulse">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">لا توجد منتجات في هذه الفئة حالياً</p>
            <Button onClick={() => setSelectedCategory("الكل")} className="bg-pink-500 hover:bg-pink-600 text-white">
              عرض جميع المنتجات
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
