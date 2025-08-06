// JavaScript Solutions for 20 DOM Challenges

// 1. Select an Element by ID
const elementById = document.getElementById("myElement");
console.log(elementById);

// 2. Select Multiple Elements by Class
const elementsByClass = document.getElementsByClassName("myClass");
for (let i = 0; i < elementsByClass.length; i++) {
  console.log(elementsByClass[i].textContent);
}

// 3. Change Text of an Element
const paragraphToChange = document.getElementById("myParagraph");
paragraphToChange.textContent = "Hello, JavaScript!";

// 4. Change Background Color of an Element
function setBackgroundColorToBlue(elementId) {
  const targetElement = document.getElementById(elementId);
  if (targetElement) {
    targetElement.style.backgroundColor = "blue";
  }
}
setBackgroundColorToBlue("myElement");

// 5. Add Event Listener for Click
const clickButton = document.getElementById("myButton");
clickButton.addEventListener("click", function () {
  alert("Button clicked!");
});

// 6. Remove an Element from the DOM
function removeElement(elementId) {
  const elementToRemove = document.getElementById(elementId);
  if (elementToRemove) {
    elementToRemove.remove();
  }
}
// Example: removeElement("myImage");

// 7. Create a New Element and Append it to the Body
function createAndAppendDiv(text) {
  const newDiv = document.createElement("div");
  newDiv.textContent = text;
  document.body.appendChild(newDiv);
}
createAndAppendDiv("This is a dynamically added div.");

// 8. Toggle a Class on an Element
function toggleButtonClass(buttonId, className) {
  const targetButton = document.getElementById(buttonId);
  targetButton.addEventListener("click", function () {
    targetButton.classList.toggle(className);
  });
}
toggleButtonClass("myButton", "active");

// 9. Change the Style of an Element Dynamically
function changeFontSizeOnClick(buttonId, elementId, size) {
  const triggerButton = document.getElementById(buttonId);
  const targetElement = document.getElementById(elementId);
  triggerButton.addEventListener("click", function () {
    targetElement.style.fontSize = size;
  });
}
changeFontSizeOnClick("myButton", "myParagraph", "24px");

// 10. Handle Mouse Hover Event
const hoverTarget = document.getElementById("myElement");
hoverTarget.addEventListener("mouseover", function () {
  hoverTarget.style.color = "red";
});
hoverTarget.addEventListener("mouseout", function () {
  hoverTarget.style.color = "black";
});

// 11. Change the Text of a Paragraph When a Button is Clicked
clickButton.addEventListener("click", function () {
  paragraphToChange.textContent = "Text changed on button click!";
});

// 12. Find and Change Parent Element’s Text
function changeParentText(childSelector) {
  const childElement = document.querySelector(childSelector);
  if (childElement && childElement.parentElement) {
    childElement.parentElement.textContent = "Parent text updated!";
  }
}
// Example: changeParentText(".myClass");

// 13. Loop Through All Elements with a Class and Change Their Style
function styleAllElementsByClass(className, bgColor) {
  const elements = document.getElementsByClassName(className);
  for (let el of elements) {
    el.style.backgroundColor = bgColor;
  }
}
styleAllElementsByClass("myClass", "yellow");

// 14. Create an Image Element Dynamically
function addImageToBody(srcUrl, altText) {
  const newImage = document.createElement("img");
  newImage.src = srcUrl;
  newImage.alt = altText;
  document.body.appendChild(newImage);
}
addImageToBody("https://via.placeholder.com/100", "Dynamic Image");

// 15. Add Multiple Event Listeners to a Single Element
clickButton.addEventListener("mouseenter", function () {
  console.log("Mouse entered button area");
});

// 16. Create a List of Items Dynamically
function createList(items) {
  const ul = document.createElement("ul");
  items.forEach(function (itemText) {
    const li = document.createElement("li");
    li.textContent = itemText;
    ul.appendChild(li);
  });
  document.body.appendChild(ul);
}
createList(["Item 1", "Item 2", "Item 3"]);

// 17. Select the First Child of an Element
function logFirstChild(parentId) {
  const parent = document.getElementById(parentId);
  if (parent && parent.firstElementChild) {
    console.log(parent.firstElementChild.textContent);
  }
}
logFirstChild("myElement");

// 18. Change the Text of All Paragraphs
function updateAllParagraphs(newText) {
  const paragraphs = document.getElementsByTagName("p");
  for (let p of paragraphs) {
    p.textContent = newText;
  }
}
updateAllParagraphs("New Text");

// 19. Create a Table Dynamically
function createTable(rows, cols) {
  const table = document.createElement("table");
  for (let i = 0; i < rows; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < cols; j++) {
      const td = document.createElement("td");
      td.textContent = `Row ${i + 1} Col ${j + 1}`;
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }
  document.body.appendChild(table);
}
createTable(3, 3);

// 20. Use querySelector to Select an Element and Modify Its Content
const firstHeading = document.querySelector("h2");
if (firstHeading) {
  firstHeading.textContent = "Updated Heading";
}
