# IntraMed Frontend Application

## 📌 Overview
This is the **Frontend application** for the IntraMed system, built using **Angular**.  
It provides **Login** and **Registration** functionality with client-side validation only.  
No backend authentication or authorization is required.

---

## 🛠️ Prerequisites
Make sure the following are installed on your system:

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)
- **Angular CLI**
  ```bash
  npm install -g @angular/cli
  ```

---

## 🚀 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd intramed-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   ng serve
   ```

4. **Open in browser**
   ```
   http://localhost:4200
   ```

---

## 🔐 Login Functionality

- The application uses a **single generic password** for all users.
- **No backend authentication** is performed.
- Password is **case-sensitive**.

### ✅ Login Credentials
```
Password: IntraMed@123
```

### 🔄 Login Flow
1. Password is validated on the frontend
2. On successful login:
   - User is redirected to **Login Successful** screen
3. On failure:
   - User remains on login screen with validation feedback

---

## 📝 Registration Forms

The Registration module collects user contact information using a **multi-step form**.

### Features
- Template-driven Angular forms
- Required field validation
- Email and Confirm Email matching
- Visual validation feedback (red highlight on invalid fields)
- Step-based navigation (Register → Submit Info → Complete)

### Fields Collected
- First Name
- Last Name
- State
- Email
- Confirm Email
- Newsletter Subscription (optional)

> ⚠️ Validation is handled entirely on the frontend.  
> No backend persistence is required unless integrated later.

---

## 🎨 UI & Validation
- Required fields are highlighted in **red**
- Labels turn red when fields are invalid
- No validation error messages are shown
- Clean and user-friendly UX

---

## 📂 Project Structure (High Level)
```
src/
 └── app/
     ├── login/
	 ├──login successfull/
     ├── register/
     ├── services/
     └── shared/
```

---

## 📌 Notes
- This application is intended for **demo / internal use**
- Backend APIs are integrated and for now regestration api is working propery but for Email You need to do some configuration like adding 
credentials to appsettings.json- Right now I have commented the email functionality to work application without error.
- Authentication logic can be extended easily

---

## 📞 Support
For questions or enhancements, please contact the development team.

---
**IntraMed Frontend Application**
