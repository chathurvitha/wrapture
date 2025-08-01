import React, { useState, Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Text, Environment, ContactShadows, Float, Sparkles, useTexture, Sphere, Cylinder, RoundedBox } from '@react-three/drei';
import { RotateCcw, Zap, DollarSign, Leaf, Play, Pause } from 'lucide-react';
import * as THREE from 'three';

const PackagingSimulator = () => {
  const productPresets = {
    smartphone: { 
      dimensions: { width: 7, height: 15, length: 1 }, 
      weight: 0.2, 
      shape: 'rounded-box',
      color: '#1f2937',
      metalness: 0.9,
      roughness: 0.1,
      emoji: '📱'
    },
    book: { 
      dimensions: { width: 15, height: 23, length: 2 }, 
      weight: 0.5, 
      shape: 'box',
      color: '#7c2d12',
      metalness: 0.0,
      roughness: 0.8,
      emoji: '📚'
    },
    bottle: { 
      dimensions: { width: 8, height: 25, length: 8 }, 
      weight: 0.3, 
      shape: 'cylinder',
      color: '#059669',
      metalness: 0.1,
      roughness: 0.2,
      emoji: '🍶'
    },
    electronics: { 
      dimensions: { width: 20, height: 15, length: 10 }, 
      weight: 1.2, 
      shape: 'box',
      color: '#374151',
      metalness: 0.7,
      roughness: 0.3,
      emoji: '📺'
    },
    fragile: { 
      dimensions: { width: 12, height: 12, length: 12 }, 
      weight: 0.8, 
      shape: 'sphere',
      color: '#dc2626',
      metalness: 0.0,
      roughness: 0.9,
      emoji: '🏺'
    }
  };
  
  const defaultProductData = {
    type: 'smartphone',
    ...productPresets.smartphone
  };
  
  const [productData, setProductData] = useState(defaultProductData);
  const [selectedMaterial, setSelectedMaterial] = useState('cardboard');
  const [isAnimating, setIsAnimating] = useState(true);
  const [showEffects, setShowEffects] = useState(true);
  
  // Enhanced Product Component
  const EnhancedProduct = ({ product, dimensions }) => {
    const meshRef = useRef();
    
    useFrame((state) => {
      if (meshRef.current && isAnimating) {
        meshRef.current.rotation.y += 0.01;
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    });
    
    const ProductShape = () => {
      const props = {
        ref: meshRef,
        castShadow: true,
        receiveShadow: true,
        position: [0, 0, 0]
      };
      
      const material = (
        <meshPhysicalMaterial 
          color={product.color}
          metalness={product.metalness}
          roughness={product.roughness}
          clearcoat={product.metalness > 0.5 ? 1 : 0}
          clearcoatRoughness={0.1}
        />
      );
      
      switch (product.shape) {
        case 'rounded-box':
          return (
            <RoundedBox 
              {...props}
              args={[dimensions.width, dimensions.height, dimensions.length]}
              radius={0.1}
              smoothness={4}
            >
              {material}
            </RoundedBox>
          );
        case 'cylinder':
          return (
            <Cylinder 
              {...props}
              args={[dimensions.width/2, dimensions.width/2, dimensions.height, 16]}
            >
              {material}
            </Cylinder>
          );
        case 'sphere':
          return (
            <Sphere 
              {...props}
              args={[Math.max(dimensions.width, dimensions.height, dimensions.length)/2, 32, 32]}
            >
              {material}
            </Sphere>
          );
        default:
          return (
            <Box 
              {...props}
              args={[dimensions.width, dimensions.height, dimensions.length]}
            >
              {material}
            </Box>
          );
      }
    };
    
    return <ProductShape />;
  };
  
  // Enhanced Material Component
  const EnhancedPackaging = ({ material, dimensions }) => {
    const meshRef = useRef();
    
    // Create procedural texture based on material type
    const texture = useMemo(() => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 512;
      const ctx = canvas.getContext('2d');
      
      // Base color
      ctx.fillStyle = material.color;
      ctx.fillRect(0, 0, 512, 512);
      
      // Add pattern based on material type
      if (material.pattern === 'corrugated') {
        // Cardboard corrugated pattern
        ctx.strokeStyle = '#654832';
        ctx.lineWidth = 2;
        for (let i = 0; i < 512; i += 8) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, 512);
          ctx.stroke();
        }
      } else if (material.pattern === 'bubbles') {
        // Bubble wrap pattern
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        for (let x = 0; x < 512; x += 20) {
          for (let y = 0; y < 512; y += 20) {
            ctx.beginPath();
            ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (material.pattern === 'organic') {
        // Organic biodegradable texture
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        for (let i = 0; i < 100; i++) {
          const x = Math.random() * 512;
          const y = Math.random() * 512;
          const size = Math.random() * 5 + 2;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (material.pattern === 'foam') {
        // Foam texture
        ctx.fillStyle = 'rgba(255,255,255,0.2)';
        for (let i = 0; i < 200; i++) {
          const x = Math.random() * 512;
          const y = Math.random() * 512;
          const size = Math.random() * 3 + 1;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(2, 2);
      return texture;
    }, [material]);
    
    useFrame((state) => {
      if (meshRef.current && isAnimating) {
        meshRef.current.rotation.y += 0.005;
      }
    });
    
    return (
      <Box 
        ref={meshRef}
        args={[dimensions.width + 0.6, dimensions.height + 0.6, dimensions.length + 0.6]} 
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial 
          map={texture}
          color={material.color}
          opacity={material.id === 'plastic' ? 0.7 : 0.5} 
          transparent 
          roughness={material.roughness}
          metalness={material.metalness}
          transmission={material.id === 'plastic' ? 0.8 : 0}
          thickness={0.5}
          emissive={material.emission}
          emissiveIntensity={0.1}
          clearcoat={material.id === 'plastic' ? 1 : 0}
          clearcoatRoughness={0.1}
        />
      </Box>
    );
  };

  const materials = [
    {
      id: 'cardboard',
      name: 'Recycled Cardboard',
      co2Impact: 0.8,
      cost: 0.25,
      sustainability: 85,
      color: '#8b5a3c',
      roughness: 0.9,
      metalness: 0.0,
      pattern: 'corrugated',
      emission: '#4a3728'
    },
    {
      id: 'biodegradable',
      name: 'Biodegradable Foam',
      co2Impact: 0.3,
      cost: 0.45,
      sustainability: 95,
      color: '#22c55e',
      roughness: 0.95,
      metalness: 0.0,
      pattern: 'organic',
      emission: '#16a34a'
    },
    {
      id: 'plastic',
      name: 'Plastic Bubble Wrap',
      co2Impact: 2.1,
      cost: 0.15,
      sustainability: 25,
      color: '#3b82f6',
      roughness: 0.05,
      metalness: 0.0,
      pattern: 'bubbles',
      emission: '#1e40af'
    },
    {
      id: 'foam',
      name: 'Styrofoam',
      co2Impact: 3.2,
      cost: 0.12,
      sustainability: 10,
      color: '#ef4444',
      roughness: 0.8,
      metalness: 0.0,
      pattern: 'foam',
      emission: '#dc2626'
    }
  ];

  const currentMaterial = materials.find(m => m.id === selectedMaterial);

  const handleProductChange = (field, value) => {
    if (field === 'type') {
      const preset = productPresets[value];
      setProductData({
        type: value,
        dimensions: preset.dimensions,
        weight: preset.weight
      });
    } else if (field === 'dimensions') {
      setProductData(prev => ({ ...prev, dimensions: { ...prev.dimensions, ...value } }));
    } else {
      setProductData(prev => ({ ...prev, [field]: value }));
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">📦 Packaging Simulator</h1>
        <p className="text-gray-600">Compare packaging materials and their environmental impact</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Visualization Placeholder */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Material Preview</h2>
            <button 
              onClick={() => {
                setProductData(defaultProductData);
                setSelectedMaterial('cardboard');
              }}
              className="btn btn-secondary text-sm"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </button>
          </div>
          
          <div className="h-80 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden relative">
            <div className="absolute top-2 right-2 z-10 flex gap-2">
              <button
                onClick={() => setIsAnimating(!isAnimating)}
                className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-all"
              >
                {isAnimating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setShowEffects(!showEffects)}
                className="bg-white/20 backdrop-blur-sm text-white px-3 py-2 rounded-lg hover:bg-white/30 transition-all text-xs"
              >
                FX
              </button>
            </div>
            <Canvas camera={{ position: [6, 6, 6], fov: 45 }} shadows>
              <Suspense fallback={null}>
                <Environment preset="studio" />
                <ambientLight intensity={0.4} />
                <directionalLight 
                  position={[10, 10, 5]} 
                  intensity={1} 
                  castShadow 
                  shadow-mapSize={[2048, 2048]}
                />
                <pointLight position={[-10, -10, -10]} intensity={0.3} color="#4f46e5" />
                
                <OrbitControls 
                  enablePan={true} 
                  enableZoom={true} 
                  enableRotate={true}
                  autoRotate={isAnimating}
                  autoRotateSpeed={2}
                />
                
                {/* Ground */}
                <ContactShadows 
                  position={[0, -2, 0]} 
                  opacity={0.4} 
                  scale={10} 
                  blur={2} 
                  far={4} 
                />
                
                {/* Enhanced Product with Realistic Shape */}
                <Float speed={isAnimating ? 2 : 0} rotationIntensity={isAnimating ? 0.1 : 0} floatIntensity={isAnimating ? 0.2 : 0}>
                  <EnhancedProduct 
                    product={productPresets[productData.type]}
                    dimensions={{
                      width: productData.dimensions.width/10,
                      height: productData.dimensions.height/10,
                      length: productData.dimensions.length/10
                    }}
                  />
                </Float>
                
                {/* Enhanced Packaging Material */}
                <Float speed={isAnimating ? 1.5 : 0} rotationIntensity={isAnimating ? 0.05 : 0}>
                  <EnhancedPackaging 
                    material={currentMaterial}
                    dimensions={{
                      width: productData.dimensions.width/10,
                      height: productData.dimensions.height/10,
                      length: productData.dimensions.length/10
                    }}
                  />
                </Float>
                
                {/* Material-specific particle effects */}
                {showEffects && selectedMaterial === 'biodegradable' && (
                  <>
                    <Sparkles count={30} scale={4} size={3} speed={0.3} color="#22c55e" />
                    {[...Array(5)].map((_, i) => (
                      <Float key={i} speed={2 + i} rotationIntensity={0.1}>
                        <Sphere args={[0.05]} position={[Math.sin(i) * 3, Math.cos(i) * 2, Math.sin(i * 2)]}>
                          <meshBasicMaterial color="#22c55e" transparent opacity={0.6} />
                        </Sphere>
                      </Float>
                    ))}
                  </>
                )}
                
                {showEffects && selectedMaterial === 'plastic' && (
                  <Sparkles count={15} scale={2} size={1} speed={0.8} color="#ef4444" />
                )}
                
                {/* Enhanced Sustainability Effects */}
                {showEffects && currentMaterial?.sustainability > 80 && (
                  <>
                    <Sparkles count={25} scale={4} size={4} speed={0.4} color="#22c55e" />
                    <pointLight position={[0, 2, 0]} intensity={0.5} color="#22c55e" />
                  </>
                )}
                
                {showEffects && currentMaterial?.sustainability < 30 && (
                  <>
                    <Sparkles count={10} scale={2} size={2} speed={0.6} color="#ef4444" />
                    <pointLight position={[0, 2, 0]} intensity={0.3} color="#ef4444" />
                  </>
                )}
                
                {/* Product and Material Labels */}
                <Text
                  position={[0, 4.5, 0]}
                  fontSize={0.5}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.02}
                  outlineColor="#000"
                >
                  {productPresets[productData.type]?.emoji} {productData.type.charAt(0).toUpperCase() + productData.type.slice(1)}
                </Text>
                
                <Text
                  position={[0, 3.8, 0]}
                  fontSize={0.3}
                  color="#ccc"
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.01}
                  outlineColor="#000"
                >
                  {currentMaterial?.name}
                </Text>
                
                {/* Sustainability Score Display */}
                <Text
                  position={[0, -3, 0]}
                  fontSize={0.3}
                  color={currentMaterial?.sustainability > 70 ? '#22c55e' : currentMaterial?.sustainability > 40 ? '#f59e0b' : '#ef4444'}
                  anchorX="center"
                  anchorY="middle"
                >
                  {currentMaterial?.sustainability}% Sustainable
                </Text>
              </Suspense>
            </Canvas>
          </div>
        </div>

        {/* Product Configuration */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold mb-4">Product Configuration</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Product Type</label>
              <select
                value={productData.type}
                onChange={(e) => handleProductChange('type', e.target.value)}
                className="input"
              >
                <option value="smartphone">📱 Smartphone</option>
                <option value="book">📚 Book</option>
                <option value="bottle">🍶 Bottle</option>
                <option value="electronics">📺 Electronics</option>
                <option value="fragile">🏺 Fragile Item</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Dimensions (cm)</label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="Width"
                  value={productData.dimensions.width}
                  onChange={(e) => handleProductChange('dimensions', { width: parseFloat(e.target.value) || 0 })}
                  className="input text-sm"
                />
                <input
                  type="number"
                  placeholder="Height"
                  value={productData.dimensions.height}
                  onChange={(e) => handleProductChange('dimensions', { height: parseFloat(e.target.value) || 0 })}
                  className="input text-sm"
                />
                <input
                  type="number"
                  placeholder="Length"
                  value={productData.dimensions.length}
                  onChange={(e) => handleProductChange('dimensions', { length: parseFloat(e.target.value) || 0 })}
                  className="input text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={productData.weight}
                onChange={(e) => handleProductChange('weight', parseFloat(e.target.value) || 0)}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Packaging Material</label>
              <div className="grid grid-cols-2 gap-2">
                {materials.map((material) => (
                  <button
                    key={material.id}
                    onClick={() => setSelectedMaterial(material.id)}
                    className={`p-3 text-left rounded-lg border-2 transition-all ${
                      selectedMaterial === material.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div 
                      className="w-4 h-4 rounded mb-1"
                      style={{ backgroundColor: material.color }}
                    ></div>
                    <div className="text-sm font-medium">{material.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Material Comparison */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-xl font-semibold mb-6">Impact Comparison</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <Leaf className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-green-600">{currentMaterial?.co2Impact}kg</div>
            <div className="text-sm text-green-700">CO₂ Footprint</div>
          </div>
          
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <DollarSign className="h-12 w-12 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-blue-600">${currentMaterial?.cost}</div>
            <div className="text-sm text-blue-700">Cost per Unit</div>
          </div>
          
          <div className="text-center p-6 bg-yellow-50 rounded-lg">
            <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-yellow-600">{currentMaterial?.sustainability}%</div>
            <div className="text-sm text-yellow-700">Sustainability Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackagingSimulator;