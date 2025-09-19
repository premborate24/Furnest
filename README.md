# Artisan Furnishings - React Ecommerce Website

A complete, responsive furniture ecommerce website built with React.js, featuring a clean minimalist design and modern user experience.

## 🚀 Features

### Core Functionality
- **Product Catalog**: Browse furniture by categories (Living, Bedroom, Dining, Office)
- **Product Search & Filtering**: Search products and filter by category, price range, and color
- **Product Details**: Detailed product pages with image galleries, color selection, and specifications
- **Shopping Cart**: Add/remove items, update quantities, and view order summary
- **Checkout Process**: Multi-step checkout with shipping, payment, and order review
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices

### Pages Included
- **Homepage**: Hero section, featured categories, bestsellers, testimonials, newsletter signup
- **Shop**: Product listing with filters and sorting options
- **Product Detail**: Individual product pages with galleries and detailed information
- **Shopping Cart**: Cart management with order summary
- **Checkout**: Multi-step checkout process (demo only)
- **About Us**: Company story, values, and team information
- **Contact Us**: Contact form and business information
- **404 Page**: Custom error page with helpful navigation

### Technical Features
- **React Router**: Client-side routing for seamless navigation
- **Context API**: Global state management for shopping cart
- **CSS Modules**: Component-scoped styling for maintainable CSS
- **React Icons**: Consistent iconography throughout the application
- **Responsive Grid**: CSS Grid and Flexbox for responsive layouts

## 🎨 Design System

### Color Palette
- **Primary**: `#2A4B2A` (Deep earthy green)
- **Secondary**: `#F9F5EB` (Off-white/cream)
- **Accent**: `#B99B6B` (Warm tan)
- **Text**: `#333333` (Dark gray)

### Typography
- **Font Family**: 'Inter' from Google Fonts
- **Responsive typography** with consistent spacing and hierarchy

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd artisan-furnishings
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

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.3.0",
  "react-icons": "^4.4.0",
  "react-scripts": "5.0.1"
}
```

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── *.module.css
├── pages/               # Page components
│   ├── Homepage.js
│   ├── ProductListingPage.js
│   ├── ProductDetailPage.js
│   ├── ShoppingCartPage.js
│   ├── CheckoutPage.js
│   ├── AboutUs.js
│   ├── ContactUs.js
│   ├── PageNotFound.js
│   └── *.module.css
├── context/             # React Context for state management
│   └── CartContext.js
├── data.js             # Mock product data
├── App.js              # Main app component with routing
├── index.js            # App entry point
└── index.css           # Global styles
```

## 🛒 Shopping Cart Features

- **Add to Cart**: Add products with selected color and quantity
- **Update Quantities**: Increase/decrease item quantities
- **Remove Items**: Remove individual items from cart
- **Persistent State**: Cart state maintained across page navigation
- **Order Summary**: Real-time calculation of subtotal, shipping, tax, and total
- **Free Shipping**: Automatic free shipping on orders over $500

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

Key responsive features:
- Collapsible navigation menu on mobile
- Responsive product grids
- Mobile-optimized forms and checkout
- Touch-friendly interface elements

## 🎯 Demo Features

- **Mock Data**: 15 detailed furniture products with high-quality images
- **Demo Checkout**: Simulated payment process (no real transactions)
- **Sample Content**: Realistic product descriptions, testimonials, and company information
- **Interactive Elements**: Hover effects, animations, and transitions

## 🚀 Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

## 🌟 Key Components

### ProductCard
Reusable component for displaying products in grids with:
- Product image with hover effects
- Product name, description, and price
- Add to cart functionality
- Quick view overlay

### CartContext
Global state management for:
- Cart items array
- Add/remove/update cart functions
- Cart totals calculation
- Item count for navigation badge

### Responsive Navigation
- Desktop: Horizontal navigation with search bar
- Mobile: Hamburger menu with slide-out navigation
- Cart badge showing item count
- Sticky positioning for easy access

## 🎨 Styling Approach

- **CSS Modules**: Component-scoped styles prevent conflicts
- **Global Styles**: Base typography, colors, and utility classes
- **CSS Custom Properties**: Consistent color and spacing variables
- **Flexbox & Grid**: Modern layout techniques for responsive design
- **Hover Effects**: Subtle animations and transitions for better UX

## 📸 Image Sources

All product images are sourced from:
- **Pexels.com**: High-quality, royalty-free furniture photography
- **Consistent Aspect Ratios**: Maintained for visual consistency
- **Optimized Loading**: Proper alt tags and responsive images

## 🔮 Future Enhancements

Potential features for future development:
- User authentication and accounts
- Product reviews and ratings
- Wishlist functionality
- Real payment integration
- Inventory management
- Order tracking
- Live chat support
- Product recommendations
- Multi-language support

## 📄 License

This project is created for demonstration purposes. All images are from Pexels.com and are royalty-free.

## 🤝 Contributing

This is a demo project, but feel free to fork and customize for your own use!

---

**Artisan Furnishings** - Transform Your Space with Beautiful, Handcrafted Furniture