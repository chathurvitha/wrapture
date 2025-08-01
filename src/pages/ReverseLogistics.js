import React, { useState } from 'react';
import { MapPin, Navigation, Recycle, Heart, Info } from 'lucide-react';

const ReverseLogistics = () => {
  const [pincode, setPincode] = useState('');
  const [locations, setLocations] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock API call
    setTimeout(() => {
      setLocations({
        recyclingCenters: [
          { name: 'Green Earth Recycling', distance: '2.3 km', address: '123 Eco Street', phone: '+1-555-0123', materials: ['Paper', 'Plastic', 'Cardboard'] },
          { name: 'EcoWaste Solutions', distance: '4.1 km', address: '456 Recycle Ave', phone: '+1-555-0456', materials: ['Electronics', 'Metal', 'Glass'] }
        ],
        ngoDropPoints: [
          { name: 'Community Green Initiative', distance: '1.8 km', address: '789 Community Center', phone: '+1-555-0789', focus: 'Packaging reuse programs' },
          { name: 'Zero Waste Collective', distance: '3.5 km', address: '321 Sustainability Blvd', phone: '+1-555-0321', focus: 'Upcycling workshops' }
        ],
        instructions: {
          paper: 'Remove all tape and labels. Flatten boxes before disposal.',
          plastic: 'Clean containers thoroughly. Check recycling codes 1-7.',
          electronics: 'Remove batteries. Wipe personal data before disposal.'
        }
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🗺️ Reverse Logistics</h1>
        <p className="text-gray-600">Find recycling centers and proper disposal methods near you</p>
      </div>

      <div className="card mb-8">
        <form onSubmit={handleSearch} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Enter PIN Code or Location</label>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="input"
              placeholder="e.g., 110001 or New Delhi"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            <Navigation className="mr-2" />
            {loading ? 'Searching...' : 'Find Locations'}
          </button>
        </form>
      </div>

      {locations && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center text-green-700">
                <Recycle className="mr-2" />
                Recycling Centers
              </h2>
              <div className="space-y-4">
                {locations.recyclingCenters.map((center, index) => (
                  <div key={index} className="p-4 border border-green-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-green-800">{center.name}</h3>
                      <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">
                        {center.distance}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{center.address}</p>
                    <p className="text-gray-600 text-sm mb-3">{center.phone}</p>
                    <div className="flex flex-wrap gap-2">
                      {center.materials.map((material, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center text-red-700">
                <Heart className="mr-2" />
                NGO Drop Points
              </h2>
              <div className="space-y-4">
                {locations.ngoDropPoints.map((ngo, index) => (
                  <div key={index} className="p-4 border border-red-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-red-800">{ngo.name}</h3>
                      <span className="text-sm text-red-600 bg-red-100 px-2 py-1 rounded">
                        {ngo.distance}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{ngo.address}</p>
                    <p className="text-gray-600 text-sm mb-2">{ngo.phone}</p>
                    <p className="text-red-700 text-sm italic">{ngo.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center text-blue-700">
                <MapPin className="mr-2" />
                Interactive Map
              </h2>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Map integration</p>
                  <p className="text-sm">(Google Maps API)</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center text-yellow-700">
                <Info className="mr-2" />
                Disposal Instructions
              </h2>
              <div className="space-y-3">
                <div className="p-3 bg-yellow-50 rounded">
                  <h4 className="font-medium text-yellow-800 mb-1">Paper & Cardboard</h4>
                  <p className="text-sm text-yellow-700">{locations.instructions.paper}</p>
                </div>
                <div className="p-3 bg-blue-50 rounded">
                  <h4 className="font-medium text-blue-800 mb-1">Plastic Materials</h4>
                  <p className="text-sm text-blue-700">{locations.instructions.plastic}</p>
                </div>
                <div className="p-3 bg-purple-50 rounded">
                  <h4 className="font-medium text-purple-800 mb-1">Electronics</h4>
                  <p className="text-sm text-purple-700">{locations.instructions.electronics}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReverseLogistics;