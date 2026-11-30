# CourseHub

CourseHub is a simple beginner-friendly website for browsing and enrolling in online courses.

## Work Division

### Frontend Developer

The Frontend Developer worked on the main website experience:

- Created the `index.html` home page
- Added the CourseHub navigation bar
- Added the hero section and welcome text
- Designed and added all course cards
- Styled the website using `style.css`
- Added the footer and responsive layout
- Created the course search feature
- Added JavaScript for adding courses to the cart
- Worked on the beginner-friendly comments for the home page
- Used `home.js` for navigation, course cards, search, and add-to-cart interactions

### Account and Shopping Developer

The Account and Shopping Developer worked on user information and shopping features:

- Created the `signin.html` sign-in page
- Added sign-in form validation
- Created the `cart.html` cart page
- Added cart and checkout page states
- Created the `profile.html` profile page
- Displayed the guest profile and enrolled-course count
- Used `cart-profile.js` for sign-in, cart, and profile page interactions

## JavaScript Files

The JavaScript work is in separate beginner-friendly files:

- `home.js` - Home page, course cards, search, and navigation
- `cart-profile.js` - Sign-in, cart page, and profile page

The HTML pages load only the JavaScript they need:

- `index.html` loads `home.js`
- `cart.html`, `profile.html`, and `signin.html` load `cart-profile.js`

## Features

- Browse eight different courses
- Search for courses by name
- Use the add-to-cart button on course cards
- View the cart page and checkout state
- Sign in with a name, email, and password
- View the guest profile
- Use the website on mobile or desktop screens

## Technologies Used

- HTML
- CSS
- JavaScript

The project does not use a separate course-data file. Each course card is written directly in `index.html`, and all card styling is in `style.css`.

## Pages

- `index.html` - Home page and course catalog
- `cart.html` - Shopping cart and checkout
- `signin.html` - Sign-in form
- `profile.html` - User information and enrolled courses

## How to Run the Project

1. Download or open this project folder.
2. Open `index.html` in a web browser.

You can also run a local server with VS Code Live Server or PowerShell:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173` in your browser.

## How the Website Works

The website uses simple JavaScript to show messages, filter courses, validate the sign-in form, and display page states.
It does not use `localStorage` or save data permanently in the browser.

## Beginner-Friendly Code

The JavaScript uses simple features that beginners can understand:

- Variables
- Functions
- `if` statements
- Loops
- Basic browser events

Each course card is written separately in `index.html`. The website does not use a separate JavaScript course-data array.

## Project Files

- `index.html` - Home page
- `cart.html` - Cart page
- `signin.html` - Sign-in page
- `profile.html` - Profile page
- `style.css` - Website colors and layout
- `home.js` - Home page JavaScript
- `cart-profile.js` - Account and shopping JavaScript
