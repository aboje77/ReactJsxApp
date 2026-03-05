// Create a JavaScript object called "product".
// An object is used to store related information together using key-value pairs.
// In this case, the object stores details about a product (an iPhone).
const product = {

  // The "name" property stores the name of the product.
  // This value can be accessed in other components using product.name.
  // Example output in the UI: "iphone 14 Pro Max"
  name: 'iphone 14 Pro Max',

  // The "description" property contains a short explanation of the product.
  // This text can be displayed in the UI to inform users about the product's features.
  // Example: It explains the design, performance, and camera capabilities.
  description: 'The iPhone 14 Pro Max features a stunning design, powerful performance, and advanced camera capabilities.',

  // The "price" property stores the cost of the product.
  // It is stored as a number (not a string), which allows it to be used
  // in calculations such as discounts, taxes, or totals.
  // Example output: 300.99
  price: 300.99,

  // The "Image" property stores the URL of the product image.
  // This URL will be used as the source (src) in an <img> tag
  // inside a React component to display the product picture.
  //
  // Example usage in JSX:
  // <img src={product.Image} alt={product.name} />
  //
  // When rendered in the browser, the image at this URL will appear.
  Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRepnyZbiRcx_-hXSXgn3-C-2wuKqUPQPZwoA&s"
}


// Export the product object as the default export of this file.
// This allows other files (such as Name.js, Price.js, Description.js, Image.js)
// to import and use this product data.
export default product;