const students = [];
      const form = document.getElementById("studentForm");
      const table = document.getElementById("studentTable");

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const marks = parseInt(document.getElementById("marks").value);

        if (name === "" || isNaN(marks)) return;

        let grade = "";
        if (marks >= 90) grade = "A";
        else if (marks >= 75) grade = "B";
        else if (marks >= 60) grade = "C";
        else if (marks >= 40) grade = "D";
        else grade = "F";

        students.push({ name, marks, grade });
        displayStudents();
        form.reset();
      });

      function displayStudents() {
        table.innerHTML = "";
        for (let i = 0; i < students.length; i++) {
          const row = document.createElement("tr");
          row.innerHTML = `<td>${students[i].name}</td><td>${students[i].marks}</td><td>${students[i].grade}</td>`;
          table.appendChild(row);
        }
      }