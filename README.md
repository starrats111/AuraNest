# AuraNest - Lifestyle Blog & Product Reviews

A comprehensive lifestyle blog website featuring product reviews, recommendations, and insights across six main categories.

## Features

- **6 Main Categories:**
  - Fashion & Accessories
  - Health & Beauty
  - Home & Garden
  - Travel & Accommodation
  - Finance & Insurance
  - Food & Beverage

- **Key Functionality:**
  - Blog article display with featured images
  - Category filtering
  - Search functionality
  - Pagination
  - Individual article pages with detailed content
  - Product recommendations within articles
  - Responsive mobile design
  - Smooth animations and transitions

- **Design:**
  - Flat design style (no 3D effects, gradients, or shadows)
  - Bright, bold colors
  - Simple shapes and modern icons
  - Clean and user-friendly interface

## File Structure

```
AuraNest/
├── index.html          # Homepage
├── about.html          # About page
├── contact.html        # Contact page
├── article.html        # Article detail page
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   ├── articles.js    # Articles data
│   ├── main.js        # General functionality
│   ├── home.js        # Homepage functionality (search, filter, pagination)
│   └── article-detail.js  # Article detail page functionality
└── README.md
```

## Usage

1. Open `index.html` in a web browser
2. Browse articles by category using the filter buttons
3. Use the search box to find specific articles
4. Click on any article card to view the full article
5. Navigate between pages using pagination controls

## Articles

The website includes 6 articles covering different categories:
- Sustainable Fashion Brands (January 2025)
- Skincare Routine for Sensitive Skin (March 2025)
- Smart Home Garden Systems (May 2025)
- Budget-Friendly Travel Destinations (July 2025)
- Investment Apps for Beginners (August 2025)
- Artisan Coffee Roasters (June 2025)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile, tablet, and desktop

## Notes

- This is a static website (no server required)
- Images are loaded from Unsplash (requires internet connection)
- All functionality is client-side JavaScript
- No external dependencies except Font Awesome icons (loaded via CDN)

## Customization

To add new articles, edit `js/articles.js` and add new objects to the `articles` array following the existing structure.

To modify styling, edit `css/style.css`. The design uses CSS custom properties (variables) for easy color and spacing customization.

