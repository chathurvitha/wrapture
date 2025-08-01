import React, { useState } from 'react';
import { ShoppingCart, Plus, Award, Leaf, Package, Star } from 'lucide-react';

const EcoShop = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products', icon: Package },
    { id: 'cardboard', name: 'Cardboard', icon: Package },
    { id: 'biodegradable', name: 'Biodegradable', icon: Leaf },
    { id: 'reusable', name: 'Reusable', icon: Award }
  ];

  const products = [
    {
      id: 1,
      name: 'Recycled Cardboard Boxes',
      category: 'cardboard',
      price: 24.99,
      originalPrice: 29.99,
      image: '📦',
      rating: 4.8,
      reviews: 156,
      ecoPoints: 50,
      description: 'Made from 100% recycled materials',
      sizes: ['Small (10x8x6)', 'Medium (15x12x8)', 'Large (20x16x10)'],
      sustainability: 95,
      co2Saved: '2.3kg per pack'
    },
    {
      id: 2,
      name: 'Biodegradable Bubble Wrap',
      category: 'biodegradable',
      price: 18.99,
      originalPrice: 25.99,
      image: '🫧',
      rating: 4.6,
      reviews: 89,
      ecoPoints: 75,
      description: 'Compostable protective packaging',
      sizes: ['50ft roll', '100ft roll', '200ft roll'],
      sustainability: 98,
      co2Saved: '4.1kg per roll'
    },
    {
      id: 3,
      name: 'Mushroom Packaging Foam',
      category: 'biodegradable',
      price: 32.99,
      originalPrice: 39.99,
      image: '🍄',
      rating: 4.9,
      reviews: 234,
      ecoPoints: 100,
      description: 'Grown from agricultural waste',
      sizes: ['1 cubic ft', '2 cubic ft', '5 cubic ft'],
      sustainability: 100,
      co2Saved: '6.7kg per pack'
    },
    {
      id: 4,
      name: 'Reusable Mailer Bags',
      category: 'reusable',
      price: 45.99,
      originalPrice: 52.99,
      image: '📮',
      rating: 4.7,
      reviews: 178,
      ecoPoints: 120,
      description: 'Durable, weather-resistant, reusable up to 100 times',
      sizes: ['6x9 inches', '9x12 inches', '12x15 inches'],
      sustainability: 92,
      co2Saved: '12.4kg over lifetime'
    },
    {
      id: 5,
      name: 'Cornstarch Packing Peanuts',
      category: 'biodegradable',
      price: 16.99,
      originalPrice: 21.99,
      image: '🌽',
      rating: 4.4,
      reviews: 67,
      ecoPoints: 60,
      description: 'Dissolves in water, completely biodegradable',
      sizes: ['2 cubic ft', '4 cubic ft', '8 cubic ft'],
      sustainability: 96,
      co2Saved: '3.2kg per bag'
    },
    {
      id: 6,
      name: 'Hemp Fiber Padding',
      category: 'biodegradable',
      price: 28.99,
      originalPrice: 34.99,
      image: '🌿',
      rating: 4.5,
      reviews: 92,
      ecoPoints: 80,
      description: 'Natural, strong, and compostable',
      sizes: ['1 lb bag', '3 lb bag', '5 lb bag'],
      sustainability: 94,
      co2Saved: '5.1kg per bag'
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product, size) => {
    const cartItem = {
      ...product,
      selectedSize: size,
      cartId: `${product.id}-${size}`,
      quantity: 1
    };
    
    const existingItem = cart.find(item => item.cartId === cartItem.cartId);
    if (existingItem) {
      setCart(cart.map(item => 
        item.cartId === cartItem.cartId 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, cartItem]);
    }
  };

  const getTotalPoints = () => {
    return cart.reduce((total, item) => total + (item.ecoPoints * item.quantity), 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🛒 Eco Shop</h1>
        <p className="text-gray-600">Sustainable packaging materials recommended just for you</p>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="card mb-8 bg-green-50 border-green-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <ShoppingCart className="h-6 w-6 text-green-600" />
              <div>
                <div className="font-semibold text-green-800">
                  {cart.length} items in cart
                </div>
                <div className="text-sm text-green-600">
                  Total: ${getTotalPrice().toFixed(2)} • {getTotalPoints()} EcoPoints
                </div>
              </div>
            </div>
            <button className="btn btn-primary">
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-green-50 border border-gray-200'
              }`}
            >
              <IconComponent className="w-4 h-4" />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card hover:shadow-lg transition-shadow">
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{product.image}</div>
              <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{product.description}</p>
            </div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-sm text-gray-500">({product.reviews})</span>
              </div>
              <div className="flex items-center space-x-1">
                <Award className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">{product.ecoPoints} pts</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Sustainability Score</span>
                <span className="text-sm font-medium text-green-600">{product.sustainability}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${product.sustainability}%` }}
                ></div>
              </div>
            </div>

            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <Leaf className="w-4 h-4 text-blue-600 mr-2" />
                <span className="text-sm text-blue-700">Saves {product.co2Saved} CO₂</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Size Options</label>
              <select className="input text-sm" id={`size-${product.id}`}>
                {product.sizes.map((size, index) => (
                  <option key={index} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-2xl font-bold text-green-600">${product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through ml-2">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              {product.originalPrice > product.price && (
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-medium">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              )}
            </div>

            <button
              onClick={() => {
                const sizeSelect = document.getElementById(`size-${product.id}`);
                addToCart(product, sizeSelect.value);
              }}
              className="btn btn-primary w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add to Kit
            </button>
          </div>
        ))}
      </div>

      {/* Rewards Section */}
      <div className="card mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <div className="text-center">
          <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-yellow-800 mb-2">
            Earn Rewards with Every Purchase!
          </h2>
          <p className="text-yellow-700 mb-4">
            Get EcoPoints for every sustainable choice. Redeem for discounts and exclusive products.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-green-600">100 pts</div>
              <div className="text-sm text-gray-600">= $5 discount</div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-blue-600">500 pts</div>
              <div className="text-sm text-gray-600">= Free shipping</div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl font-bold text-purple-600">1000 pts</div>
              <div className="text-sm text-gray-600">= Premium materials</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcoShop;