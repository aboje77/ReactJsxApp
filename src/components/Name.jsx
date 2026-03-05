// Import the product object from the product file located one level up.
// The product file likely exports an object that contains details about a product
// such as name, price, description, etc.
import product from "../product"


// Create a React functional component called "Name".
// Functional components are simple JavaScript functions that return JSX.
const Name = () => {

  // The component returns JSX that will be rendered in the UI.
  // In this case, it returns a <p> (paragraph) element.
  return (

      // Inside the paragraph tag, we use JSX curly braces {} to insert JavaScript.
      // product.name accesses the "name" property of the imported product object
      // and displays it on the screen.
      // Example:
      // If product = { name: "iPhone 15" }
      // The UI will display: iPhone 15
      <p>{product.name}</p>

  )
}


// Export the Name component so it can be imported and used in other files
// such as App.js or other components in the project.
export default Name
