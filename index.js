const express = require("express");
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");
const { sendMail } = require("./nodeMailer");
const courses = require("./course.json");
const emails = require("./email.json");
require("dotenv").config();

const app = express();
const port = +process.env.PORT;

const htmlTemplate = fs.readFileSync(
  path.join(__dirname, "emailTemplate.html"),
  "utf-8"
);

function renderTemplate(template, data) {
  return template
    .replace(/{{\s*courseName\s*}}/g, data.courseName)
    .replace(/{{\s*courseDescription\s*}}/g, data.courseDescription)
    .replace(/{{\s*courseImg\s*}}/g, data.courseImg);
}

let courseIndex = 0;

cron.schedule("*/30 * * * *", async () => {
    const email = emails.map((email) => email.email);
  const course = courses[courseIndex];
  const htmlContent = renderTemplate(htmlTemplate, course);

  await sendMail(email, course.courseName, htmlContent);

  console.log(`Sending course: ${course.courseName} to ${email}`);

  courseIndex++;
  if (courseIndex >= courses.length) {
    courseIndex = 0;
  }
});

app.listen(port, () => {
  console.log("Server Started At PORT -", port);
});
