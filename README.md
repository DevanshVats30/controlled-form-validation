# ✦ Controlled Form Component with Validation

> A modern, fully responsive React registration form with real-time validation — built as a student project to demonstrate controlled components and useState in React.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-Vanilla-264DE4?style=for-the-badge&logo=css3&logoColor=white)
![No Backend](https://img.shields.io/badge/Backend-None-lightgrey?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 📸 Preview

| Registration Form | Success Screen |
|:-----------------:|:--------------:|
| Dark glassmorphism card with all 7 fields, real-time error messages, and a disabled submit button | Green success card showing submitted details after valid registration |

---

## 🚀 Features

- ✅ **7 form fields** — Full Name, Email, Password, Confirm Password, Phone, Gender, Terms
- ✅ **Real-time validation** — errors appear as you type, green border on valid fields
- ✅ **Password show/hide** toggle (👁) on both password fields
- ✅ **Submit button** disabled until all 7 validations pass
- ✅ **Success card** displayed after valid form submission
- ✅ **Reset button** clears all fields and errors instantly
- ✅ **Fully responsive** — works on mobile (375px) and desktop
- ✅ **No external UI library** — pure React + Vanilla CSS
- ✅ **No backend / no database** — frontend-only demo

---

## 🧩 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework, functional components |
| **useState Hook** | Form state, error state, UI flags |
| **Vite** | Build tool & dev server |
| **Vanilla CSS** | Styling — glassmorphism, animations, responsive layout |

---

## 📂 Project Structure

```
fs-est/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx        ← Main form component (controlled components + validation)
│   ├── App.css        ← All styles (glassmorphism, dark theme, responsive)
│   └── main.jsx       ← Entry point — mounts App into the DOM
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or above
- npm (comes with Node.js)

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/Devanshvats30/controlled-form-validation.git

# 2. Navigate into the project folder
cd controlled-form-validation

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open **http://localhost:5173/** in your browser.

### Build for Production (optional)
```bash
npm run build
# Output files will be in the dist/ folder
```

---

## 📋 Validation Rules

| Field | Rules |
|-------|-------|
| Full Name | Required · Minimum 3 characters |
| Email | Required · Must match standard email format |
| Password | Required · Min 8 chars · Must contain uppercase, lowercase, number, special character |
| Confirm Password | Must exactly match Password field |
| Phone Number | Required · Must be exactly 10 digits |
| Gender | Required · Must select an option from dropdown |
| Terms & Conditions | Must be checked |

---

## 🏆 Learning Outcomes

1. **Controlled Components** — Understanding how React's `useState` controls form inputs (single source of truth)
2. **Real-Time Validation** — Validating inputs on every keystroke with clear, contextual error messages
3. **State Management** — Managing multiple state slices (formData, errors, UI flags) in a functional component
4. **Conditional Rendering** — Switching between form view and success view, dynamic CSS classes, button enable/disable

---

## 🧪 Test Results

**28/28 tests passed — 0 bugs found**

| Category | Tests | Result |
|----------|-------|--------|
| Initial State | 3 | ✅ All Pass |
| Field Validations (all 7 fields) | 17 | ✅ All Pass |
| Submit Logic | 2 | ✅ All Pass |
| Success Screen | 3 | ✅ All Pass |
| Reset & Mobile | 3 | ✅ All Pass |

---

## 👨‍💻 Author

**Devansh Vats**  
📧 dvats0830@gmail.com  
🐙 [@Devanshvats30](https://github.com/Devanshvats30)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
