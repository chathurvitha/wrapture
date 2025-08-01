import React, { useState } from 'react';
import { Search, Star, AlertTriangle, CheckCircle, TrendingUp, MessageSquare } from 'lucide-react';

const ReviewAnalyzer = () => {
  const [inputText, setInputText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [inputType, setInputType] = useState('text'); // 'text' or 'url'

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setLoading(true);
    
    // Mock NLP analysis
    setTimeout(() => {
      const mockResult = {
        overallScore: 72,
        totalReviews: 156,
        packagingComplaints: [
          { issue: 'Excessive plastic packaging', count: 23, severity: 'high' },
          { issue: 'Damaged during shipping', count: 18, severity: 'medium' },
          { issue: 'Non-recyclable materials', count: 12, severity: 'high' },
          { issue: 'Oversized packaging', count: 8, severity: 'low' }
        ],
        sustainabilityMentions: {
          positive: 34,
          negative: 19,
          neutral: 12
        },
        sentimentBreakdown: {
          packaging: { positive: 45, negative: 32, neutral: 23 },
          sustainability: { positive: 67, negative: 21, neutral: 12 },
          overall: { positive: 58, negative: 28, neutral: 14 }
        },
        keyInsights: [
          'Customers appreciate eco-friendly initiatives but want better protection',
          'Plastic packaging is the main sustainability concern',
          'Shipping damage correlates with packaging complaints',
          'Younger demographics mention sustainability more frequently'
        ],
        recommendations: [
          'Switch to biodegradable bubble wrap for fragile items',
          'Implement right-sized packaging to reduce waste',
          'Add sustainability messaging to packaging',
          'Consider reusable packaging options for repeat customers'
        ]
      };
      
      setAnalysisResult(mockResult);
      setLoading(false);
    }, 2000);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🔍 Seller Review Analyzer</h1>
        <p className="text-gray-600">Analyze customer reviews for packaging and sustainability insights</p>
      </div>

      {/* Input Section */}
      <div className="card mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Review Analysis Input</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setInputType('text')}
              className={`px-3 py-1 rounded text-sm ${inputType === 'text' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
            >
              Paste Text
            </button>
            <button
              onClick={() => setInputType('url')}
              className={`px-3 py-1 rounded text-sm ${inputType === 'url' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
            >
              Product URL
            </button>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          {inputType === 'text' ? (
            <div>
              <label className="block text-sm font-medium mb-2">Paste Review Text</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="input h-32 resize-none"
                placeholder="Paste customer reviews here... (multiple reviews separated by line breaks)"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">Product URL</label>
              <input
                type="url"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="input"
                placeholder="https://example.com/product/123"
                required
              />
            </div>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            <Search className="mr-2" />
            {loading ? 'Analyzing...' : 'Analyze Reviews'}
          </button>
        </form>
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-8">
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card text-center">
              <Star className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-yellow-600">{analysisResult.overallScore}</div>
              <div className="text-sm text-gray-600">Overall Score</div>
            </div>
            
            <div className="card text-center">
              <MessageSquare className="h-12 w-12 text-blue-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-blue-600">{analysisResult.totalReviews}</div>
              <div className="text-sm text-gray-600">Reviews Analyzed</div>
            </div>
            
            <div className="card text-center">
              <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-red-600">{analysisResult.packagingComplaints.length}</div>
              <div className="text-sm text-gray-600">Packaging Issues</div>
            </div>
            
            <div className="card text-center">
              <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-green-600">{analysisResult.sustainabilityMentions.positive}</div>
              <div className="text-sm text-gray-600">Positive Eco Mentions</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Packaging Complaints */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <AlertTriangle className="mr-2 text-red-500" />
                Packaging Complaints
              </h2>
              <div className="space-y-3">
                {analysisResult.packagingComplaints.map((complaint, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{complaint.issue}</div>
                      <div className="text-sm text-gray-600">{complaint.count} mentions</div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(complaint.severity)}`}>
                      {complaint.severity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sustainability Sentiment */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <CheckCircle className="mr-2 text-green-500" />
                Sustainability Sentiment
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Positive</span>
                    <span>{analysisResult.sustainabilityMentions.positive} mentions</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(analysisResult.sustainabilityMentions.positive / 65) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Negative</span>
                    <span>{analysisResult.sustainabilityMentions.negative} mentions</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: `${(analysisResult.sustainabilityMentions.negative / 65) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Neutral</span>
                    <span>{analysisResult.sustainabilityMentions.neutral} mentions</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gray-500 h-2 rounded-full"
                      style={{ width: `${(analysisResult.sustainabilityMentions.neutral / 65) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Key Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisResult.keyInsights.map((insight, index) => (
                <div key={index} className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-blue-800 text-sm">{insight}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <CheckCircle className="mr-2 text-green-500" />
              Improvement Recommendations
            </h2>
            <div className="space-y-3">
              {analysisResult.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-green-800">{recommendation}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-green-200">
              <button className="btn btn-primary mr-4">
                Generate Action Plan
              </button>
              <button className="btn btn-secondary">
                Export Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewAnalyzer;