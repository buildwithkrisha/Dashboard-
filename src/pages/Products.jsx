import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { useSearch } from '../context/SearchContext';
import { Plus, MoreVertical, Edit2, Trash2, Search, Filter, X } from 'lucide-react';

const initialProducts = [
    { id: 1, name: 'Nike Air Max 270', category: 'Footwear', price: '₹12,995', stock: 45, status: 'In Stock', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
    { id: 2, name: 'Apple Watch Series 9', category: 'Electronics', price: '₹41,900', stock: 12, status: 'Low Stock', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
    { id: 3, name: 'Sony WH-1000XM5', category: 'Electronics', price: '₹26,990', stock: 0, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
    { id: 4, name: 'Premium Leather Bag', category: 'Accessories', price: '₹4,500', stock: 28, status: 'In Stock', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
    { id: 5, name: 'Smart Home Speaker', category: 'Electronics', price: '₹8,999', stock: 55, status: 'In Stock', image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
    { id: 6, name: 'Gaming Mouse', category: 'Electronics', price: '₹2,499', stock: 100, status: 'In Stock', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
];

const Products = () => {
    const { globalSearchTerm } = useSearch();
    const [searchTerm, setSearchTerm] = useState('');
    const [productsList, setProductsList] = useState(initialProducts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '', category: 'Electronics', price: '', stock: '', status: 'In Stock', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'
    });

    const filteredProducts = productsList.filter(product => {
        const term = searchTerm || globalSearchTerm;
        if (!term) return true;
        const lowerTerm = term.toLowerCase();
        return product.name.toLowerCase().includes(lowerTerm) ||
            product.category.toLowerCase().includes(lowerTerm);
    });

    const handleAddProduct = (e) => {
        e.preventDefault();
        const productToAdd = {
            id: productsList.length + 1,
            ...newProduct
        };
        setProductsList([productToAdd, ...productsList]);
        setIsModalOpen(false);
        setNewProduct({ name: '', category: 'Electronics', price: '', stock: '', status: 'In Stock', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80' });
    };

    return (
        <MainLayout>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Products</h1>
                    <p className="text-gray-500">Manage your product inventory and catalog.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add Product</span>
                </button>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                        <Filter className="w-4 h-4" />
                        <span>Filters</span>
                    </button>
                    <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none bg-white">
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Clothing</option>
                        <option>Footwear</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                        <div className="relative h-48 bg-gray-100">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 bg-white rounded-full shadow-sm hover:text-indigo-600">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="absolute bottom-3 left-3">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-md backdrop-blur-md
                    ${product.status === 'In Stock' ? 'bg-green-500/10 text-green-700 bg-white' :
                                        product.status === 'Out of Stock' ? 'bg-red-500/10 text-red-700 bg-white' : 'bg-yellow-500/10 text-yellow-700 bg-white'}`}>
                                    {product.status}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs text-indigo-600 font-medium mb-1">{product.category}</p>
                            <h3 className="font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-lg font-bold text-gray-900">{product.price}</span>
                                <span className="text-sm text-gray-500">{product.stock} units</span>
                            </div>
                            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50">
                                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                    <Edit2 className="w-3.5 h-3.5" /> Edit
                                </button>
                                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Add New Product</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleAddProduct} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 bg-white"
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                    >
                                        <option>Electronics</option>
                                        <option>Footwear</option>
                                        <option>Accessories</option>
                                        <option>Clothing</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="₹"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                    <input
                                        type="number"
                                        required
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                        value={newProduct.stock}
                                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 bg-white"
                                        value={newProduct.status}
                                        onChange={(e) => setNewProduct({ ...newProduct, status: e.target.value })}
                                    >
                                        <option>In Stock</option>
                                        <option>Low Stock</option>
                                        <option>Out of Stock</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors mt-2">
                                Add Product
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </MainLayout>
    );
};

export default Products;
