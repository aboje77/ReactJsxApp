🛍️ React Product Card App

A simple React application that displays a product using a Bootstrap card layout. The app demonstrates component-based architecture, conditional rendering, and React-Bootstrap styling.

The application prompts the user for their name and displays a greeting message along with a product card containing product information such as name, description, image, and price.

📌 Features

⚛️ Built with React

🎨 Styled using Bootstrap and React-Bootstrap

🧩 Uses modular reusable components

👤 Prompts the user for their name

💬 Displays a personalized greeting

🖼️ Shows a GIF image only when the user enters their name

📦 Displays product details in a Bootstrap card

🗂️ Project Structure
project-folder
│
├── src
│   ├── components
│   │   ├── Name.js
│   │   ├── Price.js
│   │   ├── Description.js
│   │   └── Image.js
│   │
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
└── README.md
Components
Component	Purpose
Name.js	Displays the product name
Price.js	Displays the product price
Description.js	Displays the product description
Image.js	Displays the product image

Each component is independent and reusable, making the app modular and easy to maintain.

⚙️ Installation

Follow these steps to run the project locally.

1️⃣ Clone the repository
git clone https://github.com/your-username/react-product-card.git
2️⃣ Navigate into the project folder
cd react-product-card
3️⃣ Install dependencies
npm install
4️⃣ Install React-Bootstrap
npm install react-bootstrap bootstrap
5️⃣ Start the development server
npm start

The application will run on:

http://localhost:3000
📦 Dependencies

Main dependencies used in the project:

React

React-DOM

Bootstrap

React-Bootstrap

Install them using:

npm install react-bootstrap bootstrap
🧠 How the App Works
1️⃣ Import Bootstrap

Bootstrap styling is enabled with:

import 'bootstrap/dist/css/bootstrap.min.css';

This allows us to use Bootstrap styles across the app.

2️⃣ Product Components

The product details are separated into components:

import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

Each component returns its own JSX.

Example:

function Name() {
  return <h3>Product Name</h3>;
}
3️⃣ Bootstrap Card Layout

The product is displayed using the React-Bootstrap Card component.

<Card style={{ width: '18rem' }}>

Inside the card we display:

Product Image

Product Name

Product Description

Product Price Button

4️⃣ Prompting User Name

When the app loads, it asks the user for their name.

let firstName = prompt("What is your name?");

The value entered by the user is stored in firstName.

5️⃣ Conditional Greeting

A ternary operator is used to display a greeting.

<p>Hello {firstName ? firstName : "there"}</p>

Example outputs:

Hello John
Hello there
6️⃣ Conditional Image Rendering

The GIF image only appears if the user enters a name.

{firstName && (
  <img
    src="https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif"
    alt="Profile"
    height="100"
    width="100"
  />
)}

If firstName exists → image shows
If firstName is empty → image does not display

🎨 Styling

Additional styling is handled in:

App.css

Bootstrap utility classes like:

text-center

are also used for layout and alignment.