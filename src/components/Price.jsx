// Import the product object from the product file located in the parent directory.
// The "../product" path means we go one folder up to access the product module.
// This module likely contains product information such as name, price, description, etc.
import product from "../product"


// Create a React functional component named "Price".
// Functional components are JavaScript functions that return JSX to render UI elements.
const Price = () => {

  // The return statement contains JSX that React will render to the screen.
  return (

      // The <p> tag represents a paragraph element in HTML.
      // Inside the curly braces {} we write JavaScript expressions in JSX.
      // product.price accesses the "price" property of the imported product object
      // and displays it inside the paragraph.
      //
      // Example:
      // If the product object looks like this:
      // const product = { name: "Laptop", price: "$1200" }
      //
      // Then the output rendered on the webpage will be:
      // $1200
      <p>{product.price}</p>

  )
}


// Export the Price component so it can be imported and used
// in other files such as App.js or any other component in the React application.
export default Price
