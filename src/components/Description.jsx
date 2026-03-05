// Import the product object from the product file located in the parent directory.
// The "../product" path tells JavaScript to move one folder up and load the product module.
// This module likely exports an object containing product details such as
// name, price, description, and possibly other properties.
import product from "../product"


// Define a React functional component called "Description".
// Functional components are simple JavaScript functions that return JSX,
// which React uses to render elements in the user interface.
const Description = () => {

  // The return statement outputs JSX that will be rendered to the browser.
  return (

      // The <p> tag represents an HTML paragraph element.
      // Inside the curly braces {} we insert a JavaScript expression.
      // product.description accesses the "description" property
      // from the imported product object.
      //
      // Example:
      // If the product object looks like this:
      // const product = {
      //   name: "Smartphone",
      //   price: "$799",
      //   description: "A powerful smartphone with a high-resolution camera"
      // }
      //
      // The text displayed on the webpage will be:
      // "A powerful smartphone with a high-resolution camera"
      <p>{product.description}</p>

  )
}


// Export the Description component so it can be imported and used
// in other parts of the React application such as App.js or other UI components.
export default Description
