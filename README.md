# web2-bmi-calculator
Assignment 1
BMI Calculator

Student Information:
Name: Yermukan Zamira  
Group: SE-2510

Project Description:
This project is a BMI (Body Mass Index) calculator built with Node.js and Express. Users enter their weight in kilograms and height in meters. The server validates the input, calculates BMI, and displays the result with a category.
The interface has a responsive pink theme. BMI results are color-coded by category.

Technologies:
- Node.js
- Express
- HTML
- CSS

Project Structure:

bmi-calculator/
├── public/
│   └── styles.css
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── 01-server.png.png
├── 02-css.png.png
├── 03-form-code.png.png
├── 04-files.png.png
├── 05-form.png.png
└── 06-result.png.png

Project Steps:

1. Project Setup

I created a Node.js project, initialized it with npm, and installed Express.

npm init -y
npm install express


2. Express Server and Routes

The Express server listens on port 3000 and uses `express.urlencoded()` to read form submissions.

- `GET /` displays the BMI input form.
- `POST /calculate-bmi` validates the submitted values, calculates BMI, and displays the result.

3. BMI Calculation and Validation

The application checks that weight and height are finite numbers greater than zero. It calculates BMI using this formula:

BMI = weight (kg) / height² (m)

The result page displays the BMI value and its category:

- Underweight: BMI below 18.5
- Normal weight: BMI from 18.5 to below 25
- Overweight: BMI from 25 to below 30
- Obese: BMI of 30 or higher

4. Styling

I created `public/styles.css` to style the form, input fields, buttons, and page layout. The BMI result is color-coded according to its category.

5. Running the Application

Install the dependencies and start the server from the project folder:

npm install
node server.js

Open [http://localhost:3000](http://localhost:3000) in a browser.

Screenshots:

Step 1: Starting the Express Server

![Express server running](01-server.png.png)

Step 2: Creating the CSS Stylesheet

![CSS stylesheet in VS Code](02-css.png.png)

Step 3: Connecting the Stylesheet to the Form

![Form HTML and stylesheet link in server.js](03-form-code.png.png)

Step 4: Project File Structure

![Project files in VS Code Explorer](04-files.png.png)

Step 5: Entering Weight and Height

![BMI calculator form with sample values](05-form.png.png)

Step 6: BMI Calculation Result

![BMI result and category](06-result.png.png)

Summary:
I built a BMI calculator with Node.js and Express, added server-side input validation, and created a responsive pink interface with color-coded results. I tested the application with a weight of 58 kg and a height of 1.68 m. The calculator displayed a BMI of 20.5 and the “Normal weight” category.
