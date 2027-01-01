# Student Registration System

## 1. Project Introduction
The **Student Registration System** is a beginner-friendly web application built using **Python** and **Flask**. It lets students enter their personal and academic information through a clean registration form, validates the entered details on the server, stores the records in memory for the current session, and displays a formatted registration confirmation page.

This project is designed for a **first-year B.Tech CSE** student so the code is straightforward to read, understand, and explain during a college demonstration or viva.

## 2. Project Objective
- Learn how Flask handles web routes (`GET` and `POST` requests).
- Understand how HTML forms send data to Python using `request.form`.
- Practice server-side input validation with friendly error messages.
- Render dynamic HTML pages using Jinja2 templates and external CSS styling.

## 3. Features
- **Home Page (`/`)**: Project title, short introduction, navigation bar, registration checklist, and a **Register Now** button.
- **Student Registration Page (`/register`)**: Form collecting:
  - Student Full Name
  - Roll Number
  - Email Address
  - Department
  - Year of Study
  - Gender
  - Phone Number
- **Server-Side Input Validation**:
  - Prevents blank submissions.
  - Checks that full name and roll number are provided.
  - Validates email address format.
  - Requires selecting department, year of study, and gender.
  - Ensures the phone number contains exactly 10 digits.
  - Preserves entered values and displays clear inline error messages.
- **Registration Result Page (`/result`)**: Displays the submitted student details, generated registration ID, timestamp, confirmation message, and a button to return to the homepage.
- **About Page (`/about`)**: Explains project purpose, technologies used, and route table.
- **No Database or Login Required**: Uses simple in-memory Python storage (`registered_students` list and `latest_student` dictionary).

## 4. Technologies Used
- Python 3
- Flask
- HTML5
- CSS3 (responsive dark navy & blue theme)
- Jinja2 Templates

## 5. Folder Structure
```text
student_registration_system/
│
├── app.py
├── requirements.txt
├── README.md
│
├── templates/
│   ├── index.html
│   ├── register.html
│   ├── result.html
│   └── about.html
│
└── static/
    └── style.css
```

## 6. Installation & Setup Steps

### Step 1: Open a terminal inside the project folder
```bash
cd student_registration_system
```

### Step 2: Create a virtual environment
- **Windows (PowerShell / Command Prompt):**
  ```bash
  python -m venv venv
  ```
- **macOS / Linux:**
  ```bash
  python3 -m venv venv
  ```

### Step 3: Activate the virtual environment
- **Windows (PowerShell):**
  ```bash
  venv\Scripts\Activate.ps1
  ```
- **Windows (Command Prompt):**
  ```bash
  venv\Scripts\activate.bat
  ```
- **macOS / Linux:**
  ```bash
  source venv/bin/activate
  ```

### Step 4: Install Flask
```bash
pip install -r requirements.txt
```
*(Or install directly with `pip install flask`.)*

### Step 5: Run `app.py`
```bash
python app.py
```

### Step 6: Open in your browser
Visit:
```text
http://127.0.0.1:5000
```

Press `CTRL + C` in the terminal to stop the server.

## 7. Testing Instructions
Run through these 5 test cases on `http://127.0.0.1:5000/register`:

1. **Valid student details**: Fill in all 7 fields correctly (e.g., Name: `Aarav Sharma`, Roll No: `25CS1042`, Email: `aarav@college.edu`, Dept: `CSE`, Year: `1st Year`, Gender: `Male`, Phone: `9876543210`). Click **Submit Registration**. You should be redirected to `/result` with a green confirmation banner and all details displayed.
2. **Empty registration form**: Click **Submit Registration** without filling anything in. The page stays on `/register` with HTTP `400` and displays friendly error messages for all 7 required fields.
3. **Invalid email address**: Enter valid values everywhere except Email (e.g., `aarav-at-college`). Submit and confirm the email error message appears while your other inputs remain filled in.
4. **Missing roll number**: Leave Roll Number blank and fill out the rest. Submit and confirm `Roll number is required.` is shown.
5. **Invalid phone number**: Enter `98765` or `98765abc10` in Phone Number. Submit and confirm a clear digit/length validation error is shown.
