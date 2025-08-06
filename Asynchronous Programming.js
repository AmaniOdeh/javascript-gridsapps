//  1. Parse JSON String into Object
const jsonString = '{"name": "Alice", "age": 25, "email": "alice@example.com"}';

try {
  const userObject = JSON.parse(jsonString);
  console.log("Parsed Object:", userObject);
} catch (error) {
  console.error("Invalid JSON string:", error);
}

//  2. Stringify JavaScript Object into JSON
const user = {
  name: "Bob",
  age: 30,
  email: "bob@example.com"
};

const jsonOutput = JSON.stringify(user);
console.log("JSON String:", jsonOutput);

// 3. Display User Data Using JSON
const userJson = '{"name": "Carol", "age": 28, "email": "carol@example.com"}';

const userData = JSON.parse(userJson);
console.log("Name:", userData.name);
console.log("Age:", userData.age);
console.log("Email:", userData.email);

//  4. Parse JSON and Modify Data
let productJson = '{"productName": "Laptop", "price": 1200}';
let productData = JSON.parse(productJson);
productData.price = 999;
console.log("Updated Product:", productData);

//  5. Convert JavaScript Array to JSON
const productsArray = [
  { id: 1, name: "Mouse", price: 20 },
  { id: 2, name: "Keyboard", price: 50 }
];

const productsJson = JSON.stringify(productsArray);
console.log("JSON String of Products:", productsJson);

// 6. JSON Validation
function isValidJson(jsonString) {
  try {
    JSON.parse(jsonString);
    return true;
  } catch (error) {
    return false;
  }
}

console.log(isValidJson('{"key":"value"}')); // true
console.log(isValidJson('{key:value}')); // false

// 7. Handle API Response with JSON
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => {
    console.log("First user's name:", users[0].name);
  });

//  8. Using XMLHttpRequest for JSON API
function fetchWithXMLHttpRequest() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts", true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const posts = JSON.parse(xhr.responseText);
      console.log("Posts:", posts);
    }
  };
  xhr.send();
}
fetchWithXMLHttpRequest();

//  9. Create JSON Object from Form Data
function formToJson() {
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };
  const jsonForm = JSON.stringify(formData);
  console.log("Form JSON:", jsonForm);
}

// 10. Fetch JSON Data and Display in HTML
fetch("https://jsonplaceholder.typicode.com/todos")
  .then(response => response.json())
  .then(todos => {
    const listElement = document.getElementById("todo-list");
    todos.slice(0, 5).forEach(todo => {
      const li = document.createElement("li");
      li.textContent = todo.title;
      listElement.appendChild(li);
    });
  });

//  11. Display Multiple User Data from API
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => {
    const table = document.getElementById("user-table");
    users.forEach(user => {
      const row = table.insertRow();
      row.insertCell(0).textContent = user.name;
      row.insertCell(1).textContent = user.email;
    });
  });

// 12. AJAX Request to Send JSON Data
function sendJsonData() {
  const xhr = new XMLHttpRequest();
  const userData = JSON.stringify({
    name: "New User",
    email: "newuser@example.com"
  });

  xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
  xhr.onload = function () {
    console.log("Response:", xhr.responseText);
  };
  xhr.send(userData);
}

// 13. Handling Asynchronous Data with Promises
function fetchDataWithPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = { message: "Data fetched successfully" };
      resolve(data);
    }, 1000);
  });
}

fetchDataWithPromise().then(data => console.log(data));

//  14. Async-Await with Fetch API
async function fetchUsersAsync() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log("Users:", users);
}
fetchUsersAsync();

// 15. Convert Nested Object to JSON
const nestedUser = {
  name: "Dana",
  address: {
    street: "123 Main St",
    city: "New York"
  },
  contacts: {
    phone: "123-456-7890",
    email: "dana@example.com"
  }
};

const nestedJson = JSON.stringify(nestedUser);
console.log("Nested JSON:", nestedJson);

// 16. Send JSON Data via Fetch POST Request
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    title: "New Post",
    body: "This is a new post.",
    userId: 1
  })
})
  .then(response => response.json())
  .then(data => console.log("Post Response:", data));

// 17. Use Fetch API with Query Parameters
const userId = 3;
fetch(`https://jsonplaceholder.typicode.com/users?id=${userId}`)
  .then(response => response.json())
  .then(data => console.log("User with ID 3:", data));

// 18. Use XMLHttpRequest to Get JSON Data
function getDataWithXHR() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/comments", true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      console.log("Comments:", data);
    }
  };
  xhr.send();
}
getDataWithXHR();

// 19. Asynchronous Data Fetching with Callback
function fetchDataWithCallback(callback) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/albums", true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const albums = JSON.parse(xhr.responseText);
      callback(albums);
    }
  };
  xhr.send();
}

fetchDataWithCallback(albums => {
  console.log("Albums:", albums);
});

// 20. Error Handling with Fetch and JSON
fetch("https://jsonplaceholder.typicode.com/invalid-endpoint")
  .then(response => {
    if (!response.ok) {
      throw new Error(`❌ HTTP Error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log("✅ Data fetched successfully:", data);
  })
  .catch(error => {
    console.error("Fetch error occurred:", error.message);
    alert("حدث خطأ أثناء جلب البيانات. الرجاء المحاولة لاحقًا.");
  });
