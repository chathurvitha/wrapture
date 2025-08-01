import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  CubeIcon, 
  FireIcon, 
  CurrencyDollarIcon, 
  TrophyIcon, 
  ArrowRightIcon, 
  UsersIcon, 
  GlobeAltIcon, 
  FlagIcon, 
  BoltIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';

const PackagingRecommender = () => {
  const navigate = useNavigate();
  const [showRecommender, setShowRecommender] = useState(false);
  const [formData, setFormData] = useState({
    productType: '',
    weight: '',
    length: '',
    width: '',
    height: '',
    fragility: 'low',
    currentPackaging: ''
  });
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock API call
    setTimeout(() => {
      setRecommendation({
        material: 'Recycled Cardboard with Biodegradable Padding',
        co2Saved: '2.3 kg',
        costDifference: '-$0.45',
        ecoPoints: 150,
        sustainability: 85,
        details: 'This packaging reduces environmental impact by 65% compared to traditional options.'
      });
      setLoading(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!showRecommender) {
    return (
      <div className="min-h-screen bg-eco-pattern bg-leaf-pattern" style={{backgroundColor: 'var(--earth-gray)'}}>
        {/* Hero Section */}
        <div className="relative overflow-hidden hero-bg">
          <div className="relative max-w-7xl mx-auto px-4 py-20">
            <div className="text-center">
              <motion.div 
                className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-sm font-semibold mb-8 shadow-lg border"
                style={{color: 'var(--forest-green)', borderColor: 'var(--mint-leaf)'}}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <SparklesIcon className="w-4 h-4 mr-2" />
                AI-Powered Sustainability Platform
              </motion.div>
              <motion.h1 
                className="text-5xl md:text-7xl font-bold mb-8"
                style={{color: 'var(--charcoal-text)'}}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Welcome to <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Wrapture</span>
              </motion.h1>
              <motion.p 
                className="text-xl mb-10 max-w-4xl mx-auto leading-relaxed font-medium"
                style={{color: 'var(--charcoal-text)'}}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Revolutionary AI platform that optimizes packaging for environmental sustainability, cost-effectiveness, and carbon-conscious solutions. Reduce waste, save money, and create positive environmental impact through intelligent packaging decisions.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button 
                  size="lg"
                  onClick={() => setShowRecommender(true)}
                  className="shadow-xl px-8 py-4 text-lg font-semibold"
                  style={{backgroundColor: 'var(--eco-green)', borderColor: 'var(--forest-green)'}}
                >
                  Start Optimizing
                  <ArrowRightIcon className="ml-2 w-6 h-6" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate('/simulator')}
                  className="shadow-lg px-8 py-4 text-lg font-semibold glass-effect"
                  style={{borderColor: 'var(--sustainable-blue)', color: 'var(--sustainable-blue)'}}
                >
                  View Demo
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-12 stats-bg border-y" style={{borderColor: 'var(--mint-leaf)'}}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <motion.div 
                className="text-center p-6 rounded-xl glass-effect shadow-lg"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold mb-2 text-heading" style={{color: 'var(--eco-green)'}}>50K+</div>
                <div className="text-sm font-medium text-gray-600">Packages Optimized</div>
              </motion.div>
              <motion.div 
                className="text-center p-6 rounded-xl glass-effect shadow-lg"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold mb-2 text-heading" style={{color: 'var(--sustainable-blue)'}}>1.2M kg</div>
                <div className="text-sm font-medium text-gray-600">CO₂ Emissions Reduced</div>
              </motion.div>
              <motion.div 
                className="text-center p-6 rounded-xl glass-effect shadow-lg"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold mb-2 text-heading" style={{color: 'var(--forest-green)'}}>2,500+</div>
                <div className="text-sm font-medium text-gray-600">E-commerce Partners</div>
              </motion.div>
              <motion.div 
                className="text-center p-6 rounded-xl glass-effect shadow-lg"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold mb-2 text-heading" style={{color: 'var(--sustainable-blue)'}}>95%</div>
                <div className="text-sm font-medium text-gray-600">Cost Reduction Rate</div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 bg-leaf-pattern">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <motion.h2 
                className="text-4xl font-bold mb-4 text-heading"
                style={{color: 'var(--charcoal-text)'}}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                AI-Powered Packaging Innovation
              </motion.h2>
              <motion.p 
                className="text-lg max-w-2xl mx-auto leading-relaxed text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Revolutionary platform combining artificial intelligence, environmental consciousness, and cost optimization to transform e-commerce packaging decisions.
              </motion.p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div 
                className="glass-effect p-4 rounded-xl shadow-lg border"
                style={{borderColor: 'var(--mint-leaf)'}}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 shadow-sm"
                  style={{backgroundColor: 'var(--eco-green)'}}
                  whileHover={{ rotate: 10, scale: 1.1, transition: { duration: 0.2 } }}
                >
                  <BoltIcon className="w-4 h-4 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2 text-heading" style={{color: 'var(--charcoal-text)'}}>AI-Powered Optimization</h3>
                <p className="text-sm leading-relaxed text-gray-600">Advanced machine learning algorithms analyze product specifications to deliver intelligent, cost-effective packaging recommendations.</p>
              </motion.div>
              
              <motion.div 
                className="glass-effect p-4 rounded-xl shadow-lg border"
                style={{borderColor: 'var(--sky-mist)'}}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 shadow-sm"
                  style={{backgroundColor: 'var(--sustainable-blue)'}}
                  whileHover={{ rotate: 10, scale: 1.1, transition: { duration: 0.2 } }}
                >
                  <GlobeAltIcon className="w-4 h-4 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2 text-heading" style={{color: 'var(--charcoal-text)'}}>Carbon Footprint Reduction</h3>
                <p className="text-sm leading-relaxed text-gray-600">Real-time tracking of CO₂ emissions, waste reduction metrics, and comprehensive environmental impact analytics.</p>
              </motion.div>
              
              <motion.div 
                className="glass-effect p-4 rounded-xl shadow-lg border"
                style={{borderColor: 'var(--mint-leaf)'}}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 shadow-sm"
                  style={{backgroundColor: 'var(--forest-green)'}}
                  whileHover={{ rotate: 10, scale: 1.1, transition: { duration: 0.2 } }}
                >
                  <UsersIcon className="w-4 h-4 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2 text-heading" style={{color: 'var(--charcoal-text)'}}>EcoPoints Gamification</h3>
                <p className="text-sm leading-relaxed text-gray-600">Reward-based system with badges, leaderboards, and vendor coupons to incentivize sustainable packaging practices.</p>
              </motion.div>
              
              <motion.div 
                className="glass-effect p-4 rounded-xl shadow-lg border"
                style={{borderColor: 'var(--sky-mist)'}}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3 shadow-sm"
                  style={{backgroundColor: 'var(--sustainable-blue)'}}
                  whileHover={{ rotate: 10, scale: 1.1, transition: { duration: 0.2 } }}
                >
                  <FlagIcon className="w-4 h-4 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2 text-heading" style={{color: 'var(--charcoal-text)'}}>Dual Interface System</h3>
                <p className="text-sm leading-relaxed text-gray-600">Product-ID optimization for large sellers and Vision-based scanning for smaller artisanal businesses.</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="py-20 relative">
          <div className="absolute inset-0 opacity-50">
            <div className="w-full h-full bg-gradient-to-r from-green-50 to-blue-50" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay'}}></div>
          </div>
          <div className="relative">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">About Wrapture</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Wrapture is the world's first AI-powered sustainable packaging assistant designed specifically for e-commerce sellers. 
                  We combine cutting-edge artificial intelligence with environmental consciousness to help businesses make smarter packaging decisions.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Our platform offers everything from computer vision-based product scanning to 3D packaging simulation, 
                  helping you visualize, optimize, and implement sustainable packaging solutions that benefit both your bottom line and the planet.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">Founded in 2024 with a mission to reduce packaging waste</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">Trusted by over 2,500 e-commerce sellers worldwide</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">Saved over 1.2 million kg of CO₂ emissions</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-green-100 mb-6">
                    To make sustainable packaging accessible, affordable, and intelligent for every e-commerce business, 
                    creating a positive environmental impact at scale.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">50K+</div>
                      <div className="text-green-200 text-sm">Products Analyzed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">98%</div>
                      <div className="text-green-200 text-sm">Accuracy Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* CTA Section */}
        <div className="py-24 bg-gradient-to-r from-green-600 via-blue-600 to-green-700 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-gradient-to-tr from-white/10 to-transparent"></div>
          </div>
          <div className="max-w-5xl mx-auto text-center px-4 relative">
            <motion.h2 
              className="text-5xl md:text-6xl font-bold text-white mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Transform E-commerce Packaging
            </motion.h2>
            <motion.p 
              className="text-xl text-green-100 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Join the revolution in sustainable packaging. Reduce waste, optimize costs, and create positive environmental impact through intelligent AI-driven solutions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                size="lg"
                onClick={() => setShowRecommender(true)}
                className="bg-white hover:bg-gray-50 shadow-2xl px-10 py-5 text-xl font-bold"
                style={{color: 'var(--forest-green)'}}
              >
                Begin Optimization
                <ArrowRightIcon className="ml-3 w-6 h-6" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">📦 Packaging Recommender</h1>
          <p className="text-gray-600">Get AI-powered eco-friendly packaging recommendations</p>
        </div>
        <button 
          onClick={() => setShowRecommender(false)}
          className="px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
        >
          ← Back to Home
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="p-8">
          <CardHeader className="p-0 mb-6">
            <CardTitle className="flex items-center text-xl">
              <CubeIcon className="mr-2 w-6 h-6 text-green-600" />
              Product Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Product Type</label>
              <select
                name="productType"
                value={formData.productType}
                onChange={handleChange}
                className="input"
                required
              >
                <option value="">Select product type</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="books">Books</option>
                <option value="cosmetics">Cosmetics</option>
                <option value="food">Food Items</option>
                <option value="fragile">Fragile Items</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="input"
                  placeholder="0.5"
                  step="0.1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Fragility</label>
                <select
                  name="fragility"
                  value={formData.fragility}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Dimensions (cm)</label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  name="length"
                  value={formData.length}
                  onChange={handleChange}
                  className="input"
                  placeholder="L"
                  required
                />
                <input
                  type="number"
                  name="width"
                  value={formData.width}
                  onChange={handleChange}
                  className="input"
                  placeholder="W"
                  required
                />
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  className="input"
                  placeholder="H"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Current Packaging</label>
              <input
                type="text"
                name="currentPackaging"
                value={formData.currentPackaging}
                onChange={handleChange}
                className="input"
                placeholder="e.g., Plastic bubble wrap"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Analyzing...' : 'Get Recommendation'}
            </Button>
          </form>
          </CardContent>
        </Card>

        {recommendation && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-green-700 flex items-center">
                  <FireIcon className="w-6 h-6 mr-2" />
                  Recommended Packaging
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-medium text-green-800 mb-2">Suggested Material</h3>
                <p className="text-green-700">{recommendation.material}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                  className="text-center p-4 bg-blue-50 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <FireIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">{recommendation.co2Saved}</div>
                  <div className="text-sm text-blue-700">CO₂ Saved</div>
                </motion.div>
                
                <motion.div 
                  className="text-center p-4 bg-green-50 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <CurrencyDollarIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">{recommendation.costDifference}</div>
                  <div className="text-sm text-green-700">Cost Difference</div>
                </motion.div>
              </div>

              <motion.div 
                className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border border-yellow-200"
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <TrophyIcon className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-600">{recommendation.ecoPoints}</div>
                <div className="text-sm text-yellow-700">EcoPoints Earned</div>
              </motion.div>

              <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Sustainability Score</span>
                  <span className="text-sm font-bold text-green-600">{recommendation.sustainability}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-1000 shadow-sm"
                    style={{ width: `${recommendation.sustainability}%` }}
                  ></div>
                </div>
              </div>

              <motion.div 
                className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-sm text-blue-800 italic">{recommendation.details}</p>
              </motion.div>
            </div>
            </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PackagingRecommender;