# Home Run - Cement Product Listing

This is a React-based web application for browsing and ordering cement products.

## Features

- Product listing with images, prices, and MRP
- Add products to cart and adjust quantity (max 20 per product)
- Cart icon with item count
- Responsive grid layout

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository:**

   ```sh
   git clone https://github.com/your-username/home-run.git
   cd home-run
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

### Running the App

Start the development server:

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

### Building for Production

To create an optimized production build:

```sh
npm run build
```

The build will be output to the `build` folder.

### Running Tests

To run unit tests:

```sh
npm test
```

### Project Structure

- `src/` - Source code
  - `components/` - React components
  - `data/` - Product data
- `public/assets/` - Product images

### Accessing the Project

- **Local Development:** Use `npm start` and access via `http://localhost:3000`
- **Static Assets:** Images are in `public/assets/`
- **Main Entry Point:** `src/index.js`
- **Product Data:** `src/data/products.js`

## Customization

- Add new products in [`src/data/products.js`](src/data/products.js)
- Update styles in [`src/components/ProductCard.css`](src/components/ProductCard.css) and [`src/App.css`](src/App.css)

## License

This project is licensed under the MIT License.
