# 🧠 Genical – Mental Wellness & Appointment Booking Website

**Genical** is a responsive mental wellness website designed to provide information about psychological counseling and therapy services. It offers a user-friendly interface where visitors can explore services, register or log in, and book appointments through an interactive appointment management system.

The project is developed using **HTML5, CSS3, JavaScript and jQuery**, with browser-based local storage for managing user registration and appointment information.

---

## 🚀 Key Features

### 1. Responsive Website Design
- Modern and user-friendly interface.
- Responsive layouts for desktop, tablet and mobile devices.
- Interactive navigation bar with hamburger menu.
- Multiple sections including Home, About, Services, and Contact.
- Animated elements and scrolling effects.

### 2. User Registration
- New user registration system.
- Input validation for user details.
- Password and confirm-password matching.
- Stores registered user information in browser Local Storage.

### 3. User Login & Authentication
- Login using registered email and password.
- Validates user credentials against registered records.
- Maintains login status using Local Storage.
- Redirects authenticated users to the appointment section.
- Dynamic Login and Logout navigation options.

### 4. Appointment Booking System
- Appointment booking available to logged-in users.
- Collects the following information:
  - Full Name
  - Email Address
  - Phone Number
  - Selected Therapy Service
  - Appointment Date
- Validates user details and phone number.
- Checks whether the appointment email matches the logged-in user's email.
- Stores appointment records in Local Storage.

### 5. Appointment Details
- Displays the appointment information of the currently logged-in user.
- Retrieves appointment records using the user's email address.
- Displays the latest appointment associated with that account.

### 6. Interactive User Experience
- jQuery-powered navigation interactions.
- ScrollReveal animations.
- Animated counter sections.
- Responsive styling and visual effects.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Functionality and application logic |
| jQuery | Navigation and DOM interactions |
| Local Storage | User and appointment data management |
| ScrollReveal.js | Scroll-based animations |
| Font Awesome | Icons |

---

## 📂 Project Structure

```text
Genical-Project/
│
├── assets/
│   └── Website images and visual assets
│
├── .vscode/
│
├── index.html
├── login.html
├── registerpage.html
├── showaptDetails.html
│
├── aptbackend.js
├── client.js
├── logout.js
├── navjquery.js
├── scrollreveal.js
│
├── style1.css
├── responce.css
│
└── README.md
```

---

## ⚙️ How to Run the Project

Follow these steps to run the website locally.

**Step 1: Clone the repository**

```bash
git clone https://github.com/chalkeviraj70-commits/Genical-Project.git
```

**Step 2: Open the project folder**

```bash
cd Genical-Project
```

**Step 3: Open the project**

Open the project in Visual Studio Code.

**Step 4: Run the website**

Open `index.html` using the Live Server extension in Visual Studio Code.

The website will open in your default browser.

---

## 🔄 Application Workflow

```text
       Start
         |
         v
    Home Page
         |
         v
  User Registration
         |
         v
      Login
         |
         v
  Authentication
         |
         v
 Appointment Booking
         |
         v
  Save Appointment
         |
         v
 Appointment Details
         |
         v
       Logout
```

---

## 💾 Data Management

This project uses browser Local Storage to manage application data.

| Local Storage Key | Description |
|---|---|
| `user` | Stores registered user records |
| `isLoggedIn` | Maintains login status |
| `email` | Stores the currently logged-in user's email |
| `fetchdata` | Stores appointment records |

**Note:** This is a frontend learning project. Local Storage is used for demonstration purposes and does not provide secure, server-side authentication or database storage. Passwords are not encrypted in the current implementation.

---

## 🎯 Project Objectives

- Develop a responsive healthcare and mental wellness website.
- Understand practical implementation of HTML, CSS and JavaScript.
- Implement user registration and login functionality.
- Learn client-side form validation.
- Work with browser Local Storage for data persistence.
- Develop an interactive appointment booking workflow.
- Improve frontend development and problem-solving skills.

---

## 🔮 Future Improvements

- Integrate a backend using Python and Django.
- Implement secure user authentication.
- Connect a MySQL database for permanent data storage.
- Add appointment cancellation and rescheduling.
- Create a user dashboard to manage appointments.
- Add email notifications and appointment confirmations.

---

## 👨‍💻 Developer

**Viraj Vivek Chalke**

GitHub: [@chalkeviraj70-commits](https://github.com/chalkeviraj70-commits)

Project Repository: [Genical-Project](https://github.com/chalkeviraj70-commits/Genical-Project)

---

⭐ If you find this project useful, consider giving it a star!