const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="/styles.css">
        <title>BMI Calculator</title>
      </head>
      <body>
        <main class="card">
          <h1>BMI Calculator</h1>

          <form action="/calculate-bmi" method="POST">
            <label>
              Weight (kg):
              <input type="number" name="weight" step="any" min="0.01" required>
            </label>

            <label>
              Height (meters):
              <input type="number" name="height" step="any" min="0.01" required>
            </label>

            <button type="submit">Calculate</button>
          </form>
        </main>
      </body>
    </html>
  `);
});

app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <link rel="stylesheet" href="/styles.css">
          <title>Invalid input</title>
        </head>
        <body>
          <main class="card">
            <h1>Invalid input</h1>
            <p>Please enter a valid positive weight and height.</p>
            <a class="back-link" href="/">Go back</a>
          </main>
        </body>
      </html>
    `);
  }

  const bmi = weight / (height * height);

  let category;
  let resultClass;

  if (bmi < 18.5) {
    category = "Underweight";
    resultClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
    resultClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    resultClass = "overweight";
  } else {
    category = "Obese";
    resultClass = "obese";
  }

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="/styles.css">
        <title>BMI Result</title>
      </head>
      <body>
        <main class="card">
          <h1>BMI Result</h1>

          <div class="result ${resultClass}">
            <p>Your BMI: ${bmi.toFixed(1)}</p>
            <p>Category: ${category}</p>
          </div>

          <a class="back-link" href="/">Calculate again</a>
        </main>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});