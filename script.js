const news = [
  { title: "AI is changing world", category: "ai" },
  { title: "New iPhone launched", category: "mobile" },
  { title: "Best gadgets 2026", category: "gadgets" },
  { title: "AI tools for devs", category: "ai" }
];

let currentCategory = "all";

function displayNews() {
  const container = document.getElementById("newsContainer");
  const search = document.getElementById("search").value.toLowerCase();

  container.innerHTML = "";

  news
    .filter(item =>
      (currentCategory === "all" || item.category === currentCategory) &&
      item.title.toLowerCase().includes(search)
    )
    .forEach(item => {
      container.innerHTML += `
        <div class="card">
          <h3>${item.title}</h3>
          <p>${item.category}</p>
        </div>
      `;
    });
}

function setCategory(cat) {
  currentCategory = cat;
  displayNews();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

/* LOGIN */
function loginUser() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email && pass) {
    alert("Login Successful");
    window.location.href = "index.html";
  } else {
    alert("Enter all fields");
  }
}

/* SIGNUP */
function signupUser() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email.length > 3 && pass.length > 3) {
    alert("Signup Successful");
    window.location.href = "login.html";
  } else {
    alert("Invalid input");
  }
}

displayNews();