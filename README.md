# Wrapture - AI-Powered Sustainable Packaging Assistant

Wrapture is a comprehensive web application that helps e-commerce sellers make sustainable packaging decisions using AI recommendations, computer vision, and gamification.

## 🌟 Features

### 📦 Core Functionality
- **Packaging Recommender**: AI-powered recommendations based on product metadata
- **Vision Scanner**: Camera/upload-based product scanning with packaging suggestions
- **Reverse Logistics**: Find nearby recycling centers and disposal instructions
- **TrashGPT**: Sassy AI chatbot for sustainability questions
- **EcoPoints Dashboard**: Gamified tracking of environmental impact
- **3D Packaging Simulator**: Visualize packaging options with Three.js
- **Review Analyzer**: NLP analysis of customer reviews for packaging insights
- **Eco Shop**: Purchase sustainable packaging materials
- **Admin Dashboard**: Comprehensive analytics and seller management

### 🎨 Design Features
- Clean, modern UI with earthy eco-friendly color scheme
- Responsive design for all screen sizes
- Interactive charts and visualizations
- Gamification elements (badges, leaderboards, points)
- 3D product visualization

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wrapture
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
wrapture/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Layout.js          # Main layout with navigation
│   ├── pages/
│   │   ├── PackagingRecommender.js    # Main recommendation page
│   │   ├── VisionScanner.js           # Camera/upload scanner
│   │   ├── ReverseLogistics.js        # Recycling center finder
│   │   ├── TrashGPT.js               # AI chatbot
│   │   ├── EcoPointsDashboard.js     # Gamified dashboard
│   │   ├── PackagingSimulator.js     # 3D visualization
│   │   ├── ReviewAnalyzer.js         # Review sentiment analysis
│   │   ├── EcoShop.js               # Sustainable materials shop
│   │   └── AdminDashboard.js        # Admin analytics
│   ├── utils/
│   │   └── api.js             # API integration utilities
│   ├── App.js                 # Main app component with routing
│   ├── index.js              # React entry point
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## 🔌 Backend Integration

The app is designed to work with the following API endpoints:

- `POST /api/recommend-packaging` - Get packaging recommendations
- `POST /api/scan-product` - Analyze uploaded product images
- `POST /api/chatbot` - TrashGPT conversation
- `GET /api/find-recycling` - Find recycling centers
- `GET /api/get-dashboard/:userId` - User dashboard data
- `POST /api/review-analysis` - Analyze customer reviews
- `GET /api/admin/stats` - Admin statistics
- `GET /api/admin/sellers` - Seller performance data
- `GET /api/admin/decisions` - Packaging decisions log

## 🛠️ Technologies Used

- **Frontend**: React 18, React Router
- **Styling**: CSS3 with custom design system
- **Charts**: Recharts for data visualization
- **3D Graphics**: Three.js with React Three Fiber
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 🎮 Key Features Explained

### Packaging Recommender
Input product details (type, weight, dimensions, fragility) to get AI-powered sustainable packaging recommendations with CO₂ savings and cost analysis.

### Vision Scanner
Use your camera or upload images to automatically detect product characteristics and get instant packaging suggestions.

### TrashGPT Chatbot
Interactive AI assistant that answers sustainability questions with personality - it will roast you for bad choices and praise good ones!

### EcoPoints System
Gamified system that rewards sustainable choices with points, badges, and leaderboard rankings.

### 3D Simulator
Visualize how different packaging materials will look around your products with interactive 3D models.

### Review Analyzer
Paste customer reviews or product URLs to get NLP-powered insights about packaging complaints and sustainability sentiment.

## 🌱 Environmental Impact

Wrapture helps businesses:
- Reduce CO₂ emissions through better packaging choices
- Track and visualize environmental impact
- Find proper disposal and recycling methods
- Make data-driven sustainability decisions

## 🔧 Development

### Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes and orientations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

---

**Built with 💚 for a sustainable future**