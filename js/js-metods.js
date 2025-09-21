const methods = [
  {
    name: "map()",
    description:
      "Creates a new array by applying a function to each element of the original array.",
  },
  {
    name: "filter()",
    description:
      "Returns a new array with all elements that pass the test implemented by the provided function.",
  },
  {
    name: "forEach()",
    description: "Executes a provided function once for each array element.",
  },
  {
    name: "reduce()",
    description:
      "Applies a function against an accumulator and each element to reduce it to a single value.",
  },
  {
    name: "find()",
    description:
      "Returns the first element in the array that satisfies the provided testing function.",
  },
  {
    name: "some()",
    description:
      "Checks if at least one element in the array passes the test implemented by the function.",
  },
  {
    name: "every()",
    description:
      "Tests whether all elements in the array pass the test implemented by the provided function.",
  },
  {
    name: "includes()",
    description:
      "Determines whether an array includes a certain value among its entries.",
  },
  {
    name: "sort()",
    description:
      "Sorts the elements of an array in place and returns the sorted array.",
  },
  {
    name: "slice()",
    description:
      "Returns a shallow copy of a portion of an array into a new array object.",
  },
  {
    name: "splice()",
    description:
      "Changes the contents of an array by removing or replacing existing elements and/or adding new ones.",
  },
  {
    name: "flat()",
    description:
      "Creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.",
  },
];

const container = document.getElementById("cards-container");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeModal = document.getElementById("close-modal");

methods.forEach((method) => {
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h4");
  title.textContent = method.name;

  const button = document.createElement("button");
  button.textContent = "Read more";
  button.addEventListener("click", () => {
    modalTitle.textContent = method.name;
    modalDescription.textContent = method.description;
    modal.style.display = "flex";
  });

  card.appendChild(title);
  card.appendChild(button);
  container.appendChild(card);
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
