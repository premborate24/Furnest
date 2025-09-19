# Furnest - Indian Furniture Marketplace Design Document

## Overview

This design document outlines the technical approach for transforming the existing furniture ecommerce website into "Furnest" - an authentic Indian furniture marketplace. The transformation involves complete rebranding, Indian localization, cultural adaptation, and feature enhancements to create a platform that resonates with Indian customers.

## Architecture

### Current Architecture
- React.js with functional components and hooks
- React Router for client-side routing
- Context API for global state management (Cart)
- CSS Modules for component-scoped styling
- Mock data structure for products

### Enhanced Architecture
- Maintain existing React architecture
- Add internationalization (i18n) support for Hindi/English
- Implement Indian payment gateway integrations
- Add regional customization layer
- Integrate WhatsApp API for customer support
- Add festival/seasonal theming system

## Components and Interfaces

### 1. Brand Identity Transformation

#### Logo and Branding
- **Component**: `Logo.js` (new component)
- **Purpose**: Display "Furnest" logo with Indian-inspired design
- **Features**: 
  - SVG logo with Indian motifs (lotus, traditional patterns)
  - Responsive sizing
  - Festival-themed variations

#### Color Scheme Updates
- **Primary**: `#8B4513` (Saddle Brown - representing Indian wood)
- **Secondary**: `#FFF8DC` (Cornsilk - warm Indian cream)
- **Accent**: `#FF6347` (Tomato - vibrant Indian orange)
- **Festival**: `#FFD700` (Gold - for special occasions)

### 2. Data Model Enhancements

#### Product Data Structure
```javascript
{
  id: number,
  name: string, // Indian furniture names
  nameHindi: string, // Hindi translations
  price: number, // In INR
  originalPrice: number, // For discount display
  category: string, // Indian categories
  subcategory: string, // Diwan, Mandir, etc.
  description: string,
  longDescription: string,
  image: string, // Indian home settings
  gallery: array, // Multiple Indian context images
  inStock: boolean,
  stockCount: number,
  colors: array, // Indian color names
  materials: array, // Indian wood types
  craftRegion: string, // Rajasthan, Karnataka, etc.
  artisan: object, // Artisan information
  dimensions: object, // Feet/inches + cm
  weight: number,
  assemblyRequired: boolean,
  emiAvailable: boolean,
  codAvailable: boolean,
  deliveryDays: object, // Metro vs non-metro
  tags: array, // Traditional, Modern, etc.
  festivalCollection: string, // Diwali, Holi, etc.
  reviews: array,
  rating: number
}
```

#### Customer Data Structure
```javascript
{
  id: string,
  name: string, // Indian names
  email: string,
  phone: string, // Indian format
  addresses: array,
  preferredLanguage: string, // Hindi/English
  region: string, // State/region
  paymentMethods: array,
  wishlist: array,
  orderHistory: array,
  preferences: object // Style, budget, etc.
}
```

### 3. Component Updates

#### Navbar Component
- **File**: `src/components/Navbar.js`
- **Changes**:
  - Update logo to "Furnest"
  - Add language toggle (Hindi/English)
  - Update search placeholder text
  - Add Indian customer names in user menu
  - Update cart icon with Indian styling

#### ProductCard Component
- **File**: `src/components/ProductCard.js`
- **Changes**:
  - Display prices in INR format (₹1,25,000)
  - Add EMI information display
  - Show "Made in India" badges
  - Add regional craft indicators
  - Update hover effects with Indian colors

#### Footer Component
- **File**: `src/components/Footer.js`
- **Changes**:
  - Update company information to Indian context
  - Add Indian social media links
  - Include Indian customer service numbers
  - Add regional office information
  - Update newsletter with Indian context

### 4. Page-Level Transformations

#### Homepage (`src/pages/Homepage.js`)
- **Hero Section**: Indian family in beautifully furnished Indian home
- **Categories**: Living Room → बैठक (Baithak), Bedroom → शयन कक्ष (Shayan Kaksh)
- **Testimonials**: Indian customers with Indian names and contexts
- **Newsletter**: "अपडेट पाएं" (Get Updates) in Hindi/English

#### Product Listing (`src/pages/ProductListingPage.js`)
- **Filters**: Add Indian-specific filters (Wood Type, Craft Region, Festival Collection)
- **Sorting**: Add "Price: Low to High" in INR context
- **Product Grid**: Show Indian home settings
- **Search**: Support Hindi product names

#### Product Detail (`src/pages/ProductDetailPage.js`)
- **Breadcrumbs**: Hindi/English navigation
- **Product Info**: Artisan stories, craft region, traditional techniques
- **Pricing**: EMI options, COD availability, delivery charges
- **Tabs**: Add "Artisan Story" and "Care Instructions" tabs

#### Shopping Cart (`src/pages/ShoppingCartPage.js`)
- **Pricing**: INR formatting with proper Indian number system
- **Delivery**: Pincode-based delivery estimation
- **Payment**: Show available Indian payment methods
- **Offers**: Festival discounts, bulk purchase offers

#### Checkout (`src/pages/CheckoutPage.js`)
- **Address**: Indian address format with pincode
- **Payment**: UPI, Net Banking, COD, EMI options
- **Confirmation**: WhatsApp notification option
- **Success**: Indian celebration imagery

### 5. New Components

#### LanguageToggle Component
```javascript
// src/components/LanguageToggle.js
- Toggle between Hindi and English
- Store preference in localStorage
- Update all text content dynamically
```

#### FestivalBanner Component
```javascript
// src/components/FestivalBanner.js
- Display festival-specific banners
- Automatic festival detection
- Themed colors and imagery
```

#### EMICalculator Component
```javascript
// src/components/EMICalculator.js
- Calculate EMI for products
- Show bank-specific offers
- No-cost EMI highlighting
```

#### PincodeChecker Component
```javascript
// src/components/PincodeChecker.js
- Check delivery availability
- Estimate delivery time
- Show additional charges
```

## Data Models

### Indian Product Categories
```javascript
const indianCategories = [
  {
    id: 'living',
    name: 'Living Room',
    nameHindi: 'बैठक',
    subcategories: ['Sofa Sets', 'Diwan', 'Coffee Tables', 'TV Units']
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    nameHindi: 'शयन कक्ष',
    subcategories: ['Beds', 'Wardrobes', 'Dressing Tables', 'Nightstands']
  },
  {
    id: 'dining',
    name: 'Dining Room',
    nameHindi: 'भोजन कक्ष',
    subcategories: ['Dining Tables', 'Chairs', 'Crockery Units', 'Bar Cabinets']
  },
  {
    id: 'pooja',
    name: 'Pooja Room',
    nameHindi: 'पूजा घर',
    subcategories: ['Mandir', 'Pooja Shelves', 'Bells & Accessories']
  }
];
```

### Indian Payment Methods
```javascript
const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: 'upi-icon', popular: true },
  { id: 'paytm', name: 'Paytm', icon: 'paytm-icon', popular: true },
  { id: 'phonepe', name: 'PhonePe', icon: 'phonepe-icon', popular: true },
  { id: 'gpay', name: 'Google Pay', icon: 'gpay-icon', popular: true },
  { id: 'netbanking', name: 'Net Banking', icon: 'bank-icon' },
  { id: 'cod', name: 'Cash on Delivery', icon: 'cod-icon' },
  { id: 'emi', name: 'EMI', icon: 'emi-icon' }
];
```

## Error Handling

### Indian Context Error Messages
- Network errors in Hindi/English
- Payment failure messages with Indian context
- Delivery unavailable messages with alternatives
- Stock unavailable with restock notifications

## Testing Strategy

### Cultural Testing
- Test with Indian user personas
- Validate Hindi text rendering
- Test festival theme switching
- Verify INR price formatting
- Test regional customization

### Payment Testing
- Mock UPI transactions
- Test EMI calculations
- Validate COD workflows
- Test pincode-based delivery

### Performance Testing
- Test on Indian network conditions (3G/4G)
- Optimize for mobile-first usage
- Test image loading with Indian imagery
- Validate Hindi font loading

## Implementation Phases

### Phase 1: Core Branding (Immediate)
1. Update all "Artisan Furnishings" to "Furnest"
2. Change currency to INR throughout
3. Update customer names to Indian names
4. Replace images with Indian context

### Phase 2: Content Localization
1. Add Hindi translations
2. Update product categories
3. Add Indian product types
4. Update testimonials and content

### Phase 3: Payment Integration
1. Add Indian payment methods UI
2. Implement EMI calculator
3. Add COD option
4. Update checkout flow

### Phase 4: Regional Features
1. Add pincode checker
2. Implement festival themes
3. Add WhatsApp integration
4. Regional customization

### Phase 5: Advanced Features
1. Artisan stories
2. Traditional craft information
3. Regional language support
4. Advanced Indian features

## Security Considerations

- Secure handling of Indian payment methods
- PCI compliance for Indian cards
- Data localization requirements
- Privacy compliance with Indian regulations

## Accessibility

- Hindi screen reader support
- Keyboard navigation in both languages
- High contrast for Indian color schemes
- Mobile accessibility for Indian users

This design provides a comprehensive roadmap for transforming the existing website into an authentic Indian furniture marketplace that resonates with Indian customers while maintaining technical excellence.