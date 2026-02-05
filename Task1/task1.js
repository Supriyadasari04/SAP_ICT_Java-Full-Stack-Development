document
        .getElementById("contactForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();
          let name = document.getElementById("name").value.trim();
          let email = document.getElementById("email").value.trim();
          let message = document.getElementById("message").value.trim();
          let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
          if (name === "" || email === "" || message === "") {
            alert("Please fill all fields");
          } else if (!email.match(emailPattern)) {
            alert("Please enter a valid email");
          } else {
            alert("Message sent successfully!");
            document.getElementById("contactForm").reset();
          }
        });