"""
Student Registration System - Beginner-Friendly Flask Mini Project
A simple web application that collects student details through a form,
validates the inputs, stores records in memory, and displays the result.
"""

import re
from datetime import datetime
from flask import Flask, redirect, render_template, request, url_for

app = Flask(__name__)

# Valid choices for dropdowns and radio buttons
DEPARTMENTS = [
    "Computer Science & Engineering (CSE)",
    "Information Technology (IT)",
    "Artificial Intelligence & Data Science (AI & DS)",
    "Electronics & Communication Engineering (ECE)",
    "Electrical & Electronics Engineering (EEE)",
    "Mechanical Engineering (MECH)",
    "Civil Engineering (CIVIL)",
]

YEARS_OF_STUDY = [
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
]

GENDERS = [
    "Male",
    "Female",
    "Other",
    "Prefer not to say",
]

# In-memory storage (no database, suitable for a beginner demonstration)
# Data is reset whenever the Flask server restarts.
registered_students = []
latest_student = None


def validate_registration(form_data):
    """
    Validate all student registration fields.
    Returns a tuple: (cleaned_data, errors_dict)
    """
    full_name = form_data.get("full_name", "").strip()
    roll_number = form_data.get("roll_number", "").strip().upper()
    email = form_data.get("email", "").strip()
    department = form_data.get("department", "").strip()
    year_of_study = form_data.get("year_of_study", "").strip()
    gender = form_data.get("gender", "").strip()
    phone = form_data.get("phone", "").strip()

    errors = {}

    # 1. Student Full Name check
    if not full_name:
        errors["full_name"] = "Please enter your full name."
    elif len(full_name) < 2:
        errors["full_name"] = "Full name must be at least 2 characters long."

    # 2. Roll Number check
    if not roll_number:
        errors["roll_number"] = "Roll number is required."
    elif len(roll_number) < 3:
        errors["roll_number"] = "Please enter a valid roll number."

    # 3. Email format check
    email_pattern = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"
    if not email:
        errors["email"] = "Please enter your email address."
    elif not re.match(email_pattern, email):
        errors["email"] = "Please enter a valid email address (example: student@college.edu)."

    # 4. Department check
    if not department or department not in DEPARTMENTS:
        errors["department"] = "Please select your department from the list."

    # 5. Year of Study check
    if not year_of_study or year_of_study not in YEARS_OF_STUDY:
        errors["year_of_study"] = "Please select your current year of study."

    # 6. Gender check
    if not gender or gender not in GENDERS:
        errors["gender"] = "Please select your gender."

    # 7. Phone Number check (allows optional spaces or hyphens; must contain exactly 10 digits)
    cleaned_phone = phone.replace(" ", "").replace("-", "")
    if not phone:
        errors["phone"] = "Please enter your phone number."
    elif not cleaned_phone.isdigit():
        errors["phone"] = "Phone number must contain digits only."
    elif len(cleaned_phone) != 10:
        errors["phone"] = "Phone number must be exactly 10 digits long."

    cleaned_data = {
        "full_name": full_name,
        "roll_number": roll_number,
        "email": email,
        "department": department,
        "year_of_study": year_of_study,
        "gender": gender,
        "phone": cleaned_phone if cleaned_phone.isdigit() else phone,
    }

    return cleaned_data, errors


@app.route("/", methods=["GET"])
def home():
    """Homepage: displays project title, introduction, and Register Now button."""
    return render_template(
        "index.html",
        total_registered=len(registered_students),
        has_result=latest_student is not None,
    )


@app.route("/register", methods=["GET", "POST"])
def register():
    """
    Registration route:
    - GET: displays the blank student registration form.
    - POST: validates submitted form data and stores valid details in memory.
    """
    global latest_student

    if request.method == "POST":
        cleaned_data, errors = validate_registration(request.form)

        if errors:
            # Show the form again with friendly error messages and previous inputs
            return (
                render_template(
                    "register.html",
                    departments=DEPARTMENTS,
                    years_of_study=YEARS_OF_STUDY,
                    genders=GENDERS,
                    errors=errors,
                    form_data=request.form,
                    has_result=latest_student is not None,
                ),
                400,
            )

        # Save the validated student details in memory
        record = {
            **cleaned_data,
            "registration_id": f"SRS-{len(registered_students) + 1:03d}",
            "submitted_at": datetime.now().strftime("%d %b %Y, %I:%M %p"),
        }
        registered_students.append(record)
        latest_student = record

        # Redirect to the result page (Post/Redirect/Get pattern)
        return redirect(url_for("result"))

    # GET request: render an empty form
    return render_template(
        "register.html",
        departments=DEPARTMENTS,
        years_of_study=YEARS_OF_STUDY,
        genders=GENDERS,
        errors={},
        form_data={},
        has_result=latest_student is not None,
    )


@app.route("/result", methods=["GET"])
def result():
    """Result page: displays the latest submitted student details."""
    return render_template(
        "result.html",
        student=latest_student,
        total_registered=len(registered_students),
        has_result=latest_student is not None,
    )


@app.route("/about", methods=["GET"])
def about():
    """About page: explains project purpose, technologies, and structure."""
    return render_template(
        "about.html",
        total_registered=len(registered_students),
        has_result=latest_student is not None,
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
