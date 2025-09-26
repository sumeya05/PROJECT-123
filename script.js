// explaining
// This script manages a student dashboard with functionalities to add, edit, delete, sort, export, filter, print, refresh, view help, and logout.
// It uses an array to store student data and manipulates the DOM to display and update the information dynamically.
// Each function is responsible for a specific operation, ensuring modularity and clarity in the code structure.
// Event listener for DOMContentLoaded to ensure the script runs after the DOM is fully loaded
// It initializes the student data and sets up event listeners for various buttons to handle user interactions

document.addEventListener("DOMContentLoaded", () => {
  const studentInfoSection = document.getElementById("student-info");

  const students = [
    {
      name: "John Doe",
      course: "Introduction to Programming",
      date: "2023-01-15",
    },
    {
      name: "Jane Smith",
      course: "Data Structures",
      date: "2023-02-20",
    },
    {
      name: "Emily Johnson",
      course: "Web Development",
      date: "2023-03-10",
    },
    {
      name: "Michael Brown",
      course: "Database Systems",
      date: "2023-04-05",
    },
  ];

  // Render students
  // This function displays the list of students on the webpage
  // It creates an unordered list for each student and appends it to the student info section
  // Each list item contains the student's name, course, and enrollment date
  // The function is called initially and after any operation that modifies the student list
  // to ensure the displayed information is always up-to-date
  // It uses innerHTML to set the header and then iterates over the students array
  // to create and append the list elements dynamically
  // This approach keeps the UI in sync with the underlying data
  // ensuring a responsive and interactive user experience

  function renderStudents() {
    studentInfoSection.innerHTML = "<h2>Student Information</h2>";
    students.forEach((student, index) => {
      const ul = document.createElement("ul");
      ul.dataset.index = index;
      ul.innerHTML = `
        <li><strong>Name:</strong> ${student.name}</li>
        <li><strong>Course:</strong> ${student.course}</li>
        <li><strong>Enrollment Date:</strong> ${student.date}</li>
      `;
      studentInfoSection.appendChild(ul);
    });
  }

  // Add student
  // This function prompts the user to enter details for a new student
  // It collects the student's name, course, and enrollment date
  // If all fields are filled, it adds the new student to the students array

  function addStudent() {
    const name = prompt("Enter student name:");
    const course = prompt("Enter course name:");
    const date = prompt("Enter enrollment date (YYYY-MM-DD):");

    if (name && course && date) {
      students.push({ name, course, date });
      renderStudents();
      alert("Student added successfully.");
    } else {
      alert("All fields are required to add a student.");
    }
  }

  // Edit student
  // This function allows the user to edit the details of an existing student
  // It prompts the user to enter the index of the student they wish to edit
  // If the index is valid, it pre-fills the prompts with the current details of the student
  // The user can then modify the name, course, and date
  // If all fields are filled, it updates the student's information in the students array
  // and re-renders the student list to reflect the changes
  function editStudent() {
    const index =
      parseInt(
        prompt("Enter the index (starting from 1) of the student to edit:")
      ) - 1;

    if (students[index]) {
      const name = prompt("Edit student name:", students[index].name);
      const course = prompt("Edit course:", students[index].course);
      const date = prompt("Edit date:", students[index].date);

      if (name && course && date) {
        students[index] = { name, course, date };
        renderStudents();
        alert("Student updated successfully.");
      } else {
        alert("Update canceled or incomplete.");
      }
    } else {
      alert("Invalid student index.");
    }
  }

  // Delete student
  // This function allows the user to delete a student from the list
  // It prompts the user to enter the index of the student they wish to delete
  // If the index is valid, it asks for confirmation before removing the student
  // from the students array
  // After deletion, it re-renders the student list to reflect the changes
  // If the index is invalid, it alerts the user
  // This ensures that users do not accidentally delete students without confirmation
  function deleteStudent() {
    const index =
      parseInt(
        prompt("Enter the index (starting from 1) of the student to delete:")
      ) - 1;

    if (students[index]) {
      const confirmed = confirm(
        `Are you sure you want to delete ${students[index].name}?`
      );
      if (confirmed) {
        students.splice(index, 1);
        renderStudents();
        alert("Student deleted.");
      }
    } else {
      alert("Invalid student index.");
    }
  }

  // Sort students by name
  // This function sorts the students array alphabetically by the student's name
  // It uses the localeCompare method for accurate string comparison
  // After sorting, it re-renders the student list to display the sorted order
  // An alert is shown to inform the user that the students have been sorted
  // This function enhances the user experience by allowing easy organization of the student list
  // making it simpler to find specific students based on their names
  function sortStudents() {
    students.sort((a, b) => a.name.localeCompare(b.name));
    renderStudents();
    alert("Students sorted by name.");
  }

  // Export students as JSON
  // This function exports the current list of students as a JSON file
  // It converts the students array to a JSON string and creates a Blob object
  // Blob is used to represent the data as a file-like object
  // A temporary URL is generated for the Blob, and an anchor element is created to facilitate the download
  // The anchor's href is set to the Blob URL, and the download attribute is set to specify the filename
  // When the anchor is clicked programmatically, it triggers the download of the JSON file
  // After the download, the Blob URL is revoked to free up resources
  // An alert is shown to inform the user that the export was successful
  function exportData() {
    const jsonData = JSON.stringify(students, null, 2);
    const blob = new Blob([jsonData], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "students.json";
    a.click();

    URL.revokeObjectURL(url);
    alert("Exported as students.json");
  }

  // Filter students by course
  // This function filters the students based on a course name entered by the user
  // It prompts the user to input a course name and checks if any students are enrolled in that course
  // The filtering is case-insensitive to enhance usability
  // If matching students are found, it displays only those students in the student info section
  function filterStudents() {
    const courseName = prompt("Enter course name to filter:");
    if (!courseName) return;

    const filtered = students.filter((s) =>
      s.course.toLowerCase().includes(courseName.toLowerCase())
    );
    if (filtered.length === 0) {
      alert("No students found for that course.");
      return;
    }

    studentInfoSection.innerHTML = `<h2>Filtered by "${courseName}"</h2>`;
    filtered.forEach((student) => {
      const ul = document.createElement("ul");
      ul.innerHTML = `
        <li><strong>Name:</strong> ${student.name}</li>
        <li><strong>Course:</strong> ${student.course}</li>
        <li><strong>Enrollment Date:</strong> ${student.date}</li>
      `;
      studentInfoSection.appendChild(ul);
    });
  }

  // Print dashboard
  //Purpose: Opens the browser's print dialog to print the current page/dashboard.
  //Uses: window.print() is a built-in function.

  function printDashboard() {
    window.print();
  }

  // Refresh dashboard
  //Purpose: Refreshes the student list.
  //Assumption: renderStudents() is defined elsewhere and updates the student data display.
  //Also shows: An alert confirming the refresh.

  function refreshDashboard() {
    renderStudents();
    alert("Dashboard refreshed.");
  }

  //view help
  //Purpose: Displays a help message listing available dashboard features.
  //Output: A multi-line alert dialog showing how to use the dashboard.
  function viewHelp() {
    alert(
      "help section: \n\n- Use 'Add Student' to add a new student.\n- Use 'Edit Student' to modify existing student details.\n- Use 'Delete Student' to remove a student.\n- Use 'Sort Students' to sort the list alphabetically by name.\n- Use 'Export Data' to download the student list as a JSON file.\n- Use 'Filter Students' to view students enrolled in a specific course.\n- Use 'Refresh' to reload the student list.\n- Use 'Print' to print the current dashboard view.\n- Use 'Logout' to exit the dashboard."
    );
  }

  //logout
  //Purpose: Asks for logout confirmation and alerts the user if confirmed.

  function logout() {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
      alert("Logged out successfully.");
      // Redirect to login page or perform logout actions
    }
  }

  // Attach event listeners

  document
    .querySelector("button:nth-child(2)")
    .addEventListener("click", addStudent);
  document
    .querySelector("button:nth-child(3)")
    .addEventListener("click", editStudent);
  document
    .querySelector("button:nth-child(4)")
    .addEventListener("click", deleteStudent);
  document
    .querySelector("button:nth-child(5)")
    .addEventListener("click", sortStudents);
  document
    .querySelector("button:nth-child(6)")
    .addEventListener("click", exportData);
  document
    .querySelector("button:nth-child(7)")
    .addEventListener("click", filterStudents);
  document
    .querySelector("button:nth-child(8)")
    .addEventListener("click", refreshDashboard);
  document
    .querySelector("button:nth-child(9)")
    .addEventListener("click", printDashboard);

  document
    .querySelector("button:nth-child(11)")
    .addEventListener("click", viewHelp);
  document
    .querySelector("button:nth-child(12)")
    .addEventListener("click", logout);
  // Initial render
  renderStudents();
});
