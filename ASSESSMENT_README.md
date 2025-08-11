# E-commerce Product Card UI Assessment

## Project Overview
This project implements a responsive Product Card UI component for an e-commerce application, meeting all the requirements specified in the assessment.

## Features Implemented

### ✅ Product Card Requirements
- **Product Image**: High-quality image display with hover zoom effects
- **Product Name**: Truncated title with proper typography
- **Product Price**: Current price with optional old price display
- **Variant Options**: Dropdown for size selection (Small, Medium, Large, XL)
- **Add to Cart Button**: Functional button with Redux integration
- **Out of Stock Handling**: Disabled state when product is unavailable
- **Clean Modern Layout**: Following UI/UX best practices

### ✅ Additional Features
- **Rating Display**: Star rating system with review count
- **Quantity Input**: Number input for cart quantity (1-10)
- **Quick Actions**: Hover-revealed quick view and wishlist buttons
- **Responsive Design**: Mobile-first approach with breakpoints
- **Loading States**: Skeleton loading for better UX
- **Category Filtering**: Filter products by category
- **Hover Effects**: Smooth animations and transitions

## Technical Implementation

### Frontend Technologies
- **React 18** with functional components and hooks
- **Redux Toolkit** for state management
- **CSS3** with modern features (Grid, Flexbox, CSS Variables)
- **Font Awesome** for icons
- **React Hot Toast** for notifications

### Component Architecture
```
src/
├── components/
│   ├── ProductCard.jsx          # Main Product Card component
│   ├── ProductCard.css          # Component styles
│   └── Products.jsx             # Updated Products listing
├── pages/
│   └── ProductCardDemo.jsx      # Demo page for assessment
└── redux/                       # Cart functionality
```

### Responsive Breakpoints
- **Desktop (1200px+)**: 4-5 cards per row
- **Tablet (768px - 1199px)**: 2-3 cards per row  
- **Mobile (480px - 767px)**: 1-2 cards per row
- **Small Mobile (< 480px)**: Single column layout

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Project
1. Start the development server:
   ```bash
   npm start
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Page
Visit `/demo` route to see the Product Card showcase with sample data.

## Assessment Deliverables

### Working Demo
- **Local Development**: Run `npm start` and visit the application
- **Demo Route**: `/demo` showcases the Product Card component
- **Products Route**: `/product` shows the full product listing

### Layout Approach
The Product Card uses a **card-based design** with a clean, modern aesthetic. The layout follows a **vertical flow** with the image at the top, followed by product information, variant selection, and action buttons. The design emphasizes **visual hierarchy** through typography, spacing, and color contrast, making it easy for users to scan product information quickly.

### Responsiveness Considerations
The component implements a **mobile-first responsive design** using CSS Grid and Flexbox. On larger screens, cards display in a responsive grid that automatically adjusts the number of columns based on available space. On mobile devices, the layout stacks vertically with full-width form elements. **Touch-friendly interactions** are prioritized with appropriate button sizes and spacing for mobile users.

## Code Quality
- **Clean Architecture**: Separation of concerns with dedicated components
- **Reusable Components**: ProductCard can be used across different pages
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Performance**: Optimized re-renders and efficient state management
- **Maintainability**: Well-structured CSS with BEM methodology

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements
- Image lazy loading
- Advanced filtering and sorting
- Wishlist functionality
- Product comparison
- Social sharing features
