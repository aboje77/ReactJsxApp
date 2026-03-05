// Import Bootstrap CSS so Bootstrap styles can be used in the app
import 'bootstrap/dist/css/bootstrap.min.css';

// Import custom React components that will display product details
import Name from './components/Name';          // Component that displays the product name
import Price from './components/Price';        // Component that displays the product price
import Description from './components/Description'; // Component that displays the product description
import Image from './components/Image';        // Component that displays the product image

// Import specific components from React-Bootstrap library
import Button from 'react-bootstrap/Button';   // Bootstrap styled button
import Card from 'react-bootstrap/Card';       // Bootstrap styled card component

// Import custom CSS file for additional styling
import './App.css'


// Main App component (root component of the application)
function App() {

  // Prompt the user for their name when the app loads
  // The value entered by the user will be stored in the variable "firstName"
  let firstName = prompt("What is your name?");

  return (

    // React Fragment (<></>) is used so we don't add unnecessary elements to the DOM
    <>
      <div>

        {/* Bootstrap Card component used to display a product */}
        <Card style={{ width: '18rem' }}>

          {/* Custom Image component to display product image */}
          <Image />

          <Card.Body>

            {/* Card title showing the product name */}
            <Card.Title>
              <Name />
            </Card.Title>

            {/* Card text showing the product description */}
            <Card.Text>
              <Description />          
            </Card.Text>

            {/* Button displaying the product price */}
            <Button variant="primary">
              <Price />
            </Button>

          </Card.Body>
        </Card>


        {/* Centered greeting section */}
        <div className="text-center">

          {/* 
            Display greeting message.
            If the user entered a name, show it.
            Otherwise display "there".
            This uses a ternary operator for conditional rendering.
          */}
          <p>Hello {firstName ? firstName : "there"}</p>

        </div>


        {/* 
          Conditional rendering using logical AND (&&)

          If firstName exists (user entered a name), then display the image.
          If firstName is empty/null, the image will not appear.
        */}
        {firstName && (

          <img
            src="https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif" 
            alt="Profile"
            height="100"
            width="100"
          />

        )}

      </div>
    </>
  )
}

// Export the App component so it can be used in index.js
export default App
