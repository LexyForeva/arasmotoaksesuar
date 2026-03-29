/*
 * Admin Paneli - ARAS MOTO AKSESUAR
 * Ürün yönetimi, kategori yönetimi
 */

import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { getLoginUrl } from '@/const';

type Tab = 'products' | 'categories';

interface ProductForm {
  name: string;
  description: string;
  price: string;
  oldPrice: string;
  image: string;
  category: string;
  badge?: 'yeni' | 'popüler' | 'fırsat' | 'indirim';
  shopierUrl: string;
  trendyolUrl: string;
}

interface CategoryForm {
  id: string;
  name: string;
  description: string;
}

export default function AdminPanel() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  // Ürün form state
  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    description: '',
    price: '',
    oldPrice: '',
    image: '',
    category: '',
    shopierUrl: '',
    trendyolUrl: '',
  });

  // Kategori form state
  const [categoryForm, setCategoryForm] = useState<CategoryForm>({
    id: '',
    name: '',
    description: '',
  });

  // API calls
  const { data: products = [] } = trpc.products.list.useQuery();
  const { data: categories = [] } = trpc.categories.list.useQuery();

  const createProductMutation = trpc.products.create.useMutation();
  const deleteProductMutation = trpc.products.delete.useMutation();
  const createCategoryMutation = trpc.categories.create.useMutation();
  const deleteCategoryMutation = trpc.categories.delete.useMutation();

  // Auth kontrolü
  if (authLoading) {
    return (
      <div style={{ background: '#111111', minHeight: '100vh' }} className="flex items-center justify-center">
        <div style={{ color: '#888' }}>Yükleniyor...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{ background: '#111111', minHeight: '100vh' }} className="flex items-center justify-center">
        <div className="text-center">
          <h2 style={{ fontFamily: 'Oswald, sans-serif', color: 'white', fontSize: '24px', marginBottom: '12px' }}>
            ADMIN PANELİ
          </h2>
          <p style={{ color: '#888', marginBottom: '24px' }}>Admin paneline erişmek için giriş yapmalısınız.</p>
          <a
            href={getLoginUrl()}
            className="px-6 py-3 font-bold text-sm"
            style={{ background: '#16a34a', color: 'white', fontFamily: 'Oswald, sans-serif', borderRadius: '3px', textDecoration: 'none' }}
          >
            GİRİŞ YAP
          </a>
        </div>
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div style={{ background: '#111111', minHeight: '100vh' }} className="flex items-center justify-center">
        <div className="text-center">
          <h2 style={{ fontFamily: 'Oswald, sans-serif', color: 'white', fontSize: '24px', marginBottom: '12px' }}>
            ERIŞIM REDDEDILDI
          </h2>
          <p style={{ color: '#888' }}>Bu sayfaya erişim için admin yetkiniz olması gerekiyor.</p>
        </div>
      </div>
    );
  }

  const handleAddProduct = async () => {
    try {
      await createProductMutation.mutateAsync(productForm);
      setProductForm({
        name: '',
        description: '',
        price: '',
        oldPrice: '',
        image: '',
        category: '',
        shopierUrl: '',
        trendyolUrl: '',
      });
      setShowProductForm(false);
    } catch (error) {
      console.error('Ürün ekleme hatası:', error);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      try {
        await deleteProductMutation.mutateAsync({ id });
      } catch (error) {
        console.error('Ürün silme hatası:', error);
      }
    }
  };

  const handleAddCategory = async () => {
    try {
      await createCategoryMutation.mutateAsync(categoryForm);
      setCategoryForm({ id: '', name: '', description: '' });
      setShowCategoryForm(false);
    } catch (error) {
      console.error('Kategori ekleme hatası:', error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) {
      try {
        await deleteCategoryMutation.mutateAsync({ id });
      } catch (error) {
        console.error('Kategori silme hatası:', error);
      }
    }
  };

  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: '#0a0a0a', borderBottom: '2px solid #16a34a' }}>
        <div className="container mx-auto px-4 py-5" style={{ maxWidth: '1400px' }}>
          <h1
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontWeight: 700,
              fontSize: '28px',
              color: 'white',
              letterSpacing: '0.05em',
            }}
          >
            ADMIN PANELİ
          </h1>
          <p style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif', marginTop: '4px' }}>
            Hoşgeldiniz, {user.name}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1400px' }}>
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b" style={{ borderColor: '#222' }}>
          <button
            onClick={() => setActiveTab('products')}
            className="px-4 py-3 font-bold text-sm transition-colors"
            style={{
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '0.05em',
              color: activeTab === 'products' ? '#22c55e' : '#666',
              borderBottom: activeTab === 'products' ? '2px solid #16a34a' : 'none',
            }}
          >
            ÜRÜNLER
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className="px-4 py-3 font-bold text-sm transition-colors"
            style={{
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '0.05em',
              color: activeTab === 'categories' ? '#22c55e' : '#666',
              borderBottom: activeTab === 'categories' ? '2px solid #16a34a' : 'none',
            }}
          >
            KATEGORİLER
          </button>
        </div>

        {/* Ürünler Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 style={{ fontFamily: 'Oswald, sans-serif', color: 'white', fontSize: '20px' }}>
                ÜRÜN YÖNETİMİ
              </h2>
              <button
                onClick={() => setShowProductForm(!showProductForm)}
                className="flex items-center gap-2 px-4 py-2 font-bold text-sm"
                style={{
                  background: '#16a34a',
                  color: 'white',
                  fontFamily: 'Oswald, sans-serif',
                  borderRadius: '3px',
                  border: 'none',
                }}
              >
                <Plus size={16} />
                YENİ ÜRÜN EKLE
              </button>
            </div>

            {/* Ürün Ekleme Formu */}
            {showProductForm && (
              <div
                className="mb-8 p-6 rounded"
                style={{ background: '#1a1a1a', border: '1px solid #222' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Ürün Adı"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Fiyat"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Kategori"
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Resim URL"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Shopier URL"
                    value={productForm.shopierUrl}
                    onChange={(e) => setProductForm({ ...productForm, shopierUrl: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Trendyol URL"
                    value={productForm.trendyolUrl}
                    onChange={(e) => setProductForm({ ...productForm, trendyolUrl: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                </div>
                <textarea
                  placeholder="Açıklama"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded text-sm mt-4"
                  style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  rows={3}
                />
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={handleAddProduct}
                    className="px-4 py-2 font-bold text-sm"
                    style={{
                      background: '#16a34a',
                      color: 'white',
                      fontFamily: 'Oswald, sans-serif',
                      borderRadius: '3px',
                      border: 'none',
                    }}
                  >
                    KAYDET
                  </button>
                  <button
                    onClick={() => setShowProductForm(false)}
                    className="px-4 py-2 font-bold text-sm"
                    style={{
                      background: '#333',
                      color: 'white',
                      fontFamily: 'Oswald, sans-serif',
                      borderRadius: '3px',
                      border: 'none',
                    }}
                  >
                    İPTAL
                  </button>
                </div>
              </div>
            )}

            {/* Ürün Listesi */}
            <div className="space-y-3">
              {products.length > 0 ? (
                products.map((product: any) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 rounded"
                    style={{ background: '#1a1a1a', border: '1px solid #222' }}
                  >
                    <div className="flex-1">
                      <h3 style={{ color: 'white', fontFamily: 'Oswald, sans-serif', marginBottom: '4px' }}>
                        {product.name}
                      </h3>
                      <p style={{ color: '#888', fontSize: '13px' }}>
                        {product.category} • {product.price}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="p-2 text-red-500 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <div style={{ color: '#666', textAlign: 'center', padding: '20px' }}>
                  Henüz ürün eklenmemiş
                </div>
              )}
            </div>
          </div>
        )}

        {/* Kategoriler Tab */}
        {activeTab === 'categories' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 style={{ fontFamily: 'Oswald, sans-serif', color: 'white', fontSize: '20px' }}>
                KATEGORİ YÖNETİMİ
              </h2>
              <button
                onClick={() => setShowCategoryForm(!showCategoryForm)}
                className="flex items-center gap-2 px-4 py-2 font-bold text-sm"
                style={{
                  background: '#16a34a',
                  color: 'white',
                  fontFamily: 'Oswald, sans-serif',
                  borderRadius: '3px',
                  border: 'none',
                }}
              >
                <Plus size={16} />
                YENİ KATEGORİ EKLE
              </button>
            </div>

            {/* Kategori Ekleme Formu */}
            {showCategoryForm && (
              <div
                className="mb-8 p-6 rounded"
                style={{ background: '#1a1a1a', border: '1px solid #222' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Kategori ID"
                    value={categoryForm.id}
                    onChange={(e) => setCategoryForm({ ...categoryForm, id: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                  <input
                    type="text"
                    placeholder="Kategori Adı"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    className="px-3 py-2 rounded text-sm"
                    style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  />
                </div>
                <textarea
                  placeholder="Açıklama"
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded text-sm mt-4"
                  style={{ background: '#111', border: '1px solid #333', color: 'white' }}
                  rows={2}
                />
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={handleAddCategory}
                    className="px-4 py-2 font-bold text-sm"
                    style={{
                      background: '#16a34a',
                      color: 'white',
                      fontFamily: 'Oswald, sans-serif',
                      borderRadius: '3px',
                      border: 'none',
                    }}
                  >
                    KAYDET
                  </button>
                  <button
                    onClick={() => setShowCategoryForm(false)}
                    className="px-4 py-2 font-bold text-sm"
                    style={{
                      background: '#333',
                      color: 'white',
                      fontFamily: 'Oswald, sans-serif',
                      borderRadius: '3px',
                      border: 'none',
                    }}
                  >
                    İPTAL
                  </button>
                </div>
              </div>
            )}

            {/* Kategori Listesi */}
            <div className="space-y-3">
              {categories.length > 0 ? (
                categories.map((category: any) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between p-4 rounded"
                    style={{ background: '#1a1a1a', border: '1px solid #222' }}
                  >
                    <div>
                      <h3 style={{ color: 'white', fontFamily: 'Oswald, sans-serif', marginBottom: '4px' }}>
                        {category.name}
                      </h3>
                      <p style={{ color: '#888', fontSize: '13px' }}>
                        ID: {category.id}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="p-2 text-red-500 hover:bg-red-500/10 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <div style={{ color: '#666', textAlign: 'center', padding: '20px' }}>
                  Henüz kategori eklenmemiş
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
