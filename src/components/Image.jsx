// Import the product object from the product file located in the parent directory.
// The "../product" path means the file is one folder above the current file.
// The product object likely contains properties such as:
// name, price, description, and image.
import product from "../product"


// Create a React functional component named "Image".
// Functional components are JavaScript functions that return JSX,
// which React renders to the browser UI.
const Image = () => {

  // The return statement outputs JSX that will be displayed on the webpage.
  return (

      // The <img> tag is an HTML element used to display images.
      // In JSX, attributes like src and alt can receive JavaScript values
      // using curly braces {}.

      // src={product.Image}
      // This sets the image source using the "Image" property from the product object.
      // It should contain the URL or file path of the product image.
      //
      // Example:
      // product.Image = "https://example.com/product-image.jpg"

      // alt={product.name}
      // The alt attribute provides alternative text for the image.
      // This improves accessibility and helps screen readers describe the image.
      // It also appears if the image fails to load.

      // Example:
      // If product.name = "Smartphone"
      // The alt text will be "Smartphone"

      <img src={product.Image} alt={product.name} />
  )
}


// Export the Image component so it can be imported and used
// in other files such as App.js or other React components.
export default Image