import React, { useState, useEffect } from "react";
import { Product } from "@/entities/Product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { UploadFile } from "@/integrations/Core";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "أحمر شفاه",
    stock: "",
    image_url: "",
    featured: false
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    const data = await Product.list("-created_date");
    setProducts(data);
    setIsLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    if (editingProduct) {
      await Product.update(editingProduct.id, productData);
    } else {
      await Product.create(productData);
    }

    resetForm();
    loadProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || "",
      price: product.price.toString(),
      category: product.category,
      stock: product.stock?.toString() || "0",
      image_url: product.image_url || "",
      featured: product.featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (productId) => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
      await Product.delete(productId);
      loadProducts();
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const { file_url } = await UploadFile({ file });
    setFormData({ ...formData, image_url: file_url });
    setUploadingImage(false);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "أحمر شفاه",
      stock: "",
      image_url: "",
      featured: false
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-pink-500">إدارة منتجات المكياج</h1>
          <p className="text-gray-600 mt-1">إضافة، تعديل، وحذف المنتجات</p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)} className="bg-pink-500 hover:bg-pink-600 gap-2">
            <Plus className="w-5 h-5" />
            إضافة منتج جديد
          </Button>
        )}
      </div>

      {showForm && (
        <Card className="p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
            </h2>
            <Button variant="ghost" size="icon" onClick={resetForm}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>اسم المنتج *</Label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="مثال: طقم مكياج"
                />
              </div>

              <div>
                <Label>السعر (ريال) *</Label>
                <Input
                  required
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  placeholder="99.99"
                />
              </div>

              <div>
                <Label>الفئة *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({...formData, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الفئة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="أحمر شفاه">أحمر شفاه</SelectItem>
                    <SelectItem value="كريم أساس">كريم أساس</SelectItem>
                    <SelectItem value="بودرة">بودرة</SelectItem>
                    <SelectItem value="مستحضرات عيون">مستحضرات عيون</SelectItem>
                    <SelectItem value="مستحضرات وجه">مستحضرات وجه</SelectItem>
                    <SelectItem value="إكسسوارات">إكسسوارات</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>الكمية المتوفرة *</Label>
                <Input
                  required
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  placeholder="50"
                />
              </div>
            </div>

            <div>
              <Label>الوصف</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="وصف تفصيلي للمنتج..."
                rows={4}
              />
            </div>

            <div>
              <Label>صورة المنتج</Label>
              <div className="flex gap-4 items-center">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                />
                {uploadingImage && <span className="text-sm text-gray-500">جاري الرفع...</span>}
              </div>
              {formData.image_url && (
                <img src={formData.image_url} alt="معاينة" className="mt-2 w-32 h-32 object-cover rounded-lg" />
              )}
            </div>

            <div className="flex items-center gap-2">
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData({...formData, featured: checked})}
              />
              <Label htmlFor="featured">منتج مميز (يظهر في الصفحة الرئيسية)</Label>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={resetForm}>
                إلغاء
              </Button>
              <Button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white">
                {editingProduct ? "حفظ التعديلات" : "إضافة المنتج"}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <img
              src={product.image_url || "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop"}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                {product.featured && (
                  <Badge className="bg-pink-100 text-pink-800">مميز</Badge>
                )}
              </div>
              <Badge className="mb-2">{product.category}</Badge>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {product.description || "لا يوجد وصف"}
              </p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-bold text-pink-500">{product.price} ريال</span>
                <span className="text-sm text-gray-500">الكمية: {product.stock || 0}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(product)}
                  className="flex-1 gap-2 border-pink-500 text-pink-500 hover:bg-pink-50"
                >
                  <Pencil className="w-4 h-4" />
                  تعديل
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {products.length === 0 && !isLoading && (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-4">لا توجد منتجات حالياً</p>
          <Button onClick={() => setShowForm(true)} className="bg-pink-500 hover:bg-pink-600 text-white">
            إضافة أول منتج
          </Button>
        </div>
      )}
    </div>
  );
}
