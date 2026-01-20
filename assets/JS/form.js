const LOCALSTORAGE_KEY = "saved-text";

const saveFunction = function () {
  const inputElement = document.getElementById("inputFirstName").value;
  const inputValue = inputElement.trim();

  if (inputValue) {
    localStorage.setItem(LOCALSTORAGE_KEY, inputValue);
    const form = document.querySelector("form");
    form.reset();

    const toast = document.getElementById("save-toast");
    toast.classList.add("show");
    setTimeout(function () {
      toast.classList.remove("show");
    }, 3000);
  } else {
    alert("Please enter a name before saving.");
  }
};

const deleteFunction = function () {
  const textArea = document.getElementById("inputFirstName");
  textArea.value = "";
  localStorage.removeItem(LOCALSTORAGE_KEY);

  const toast = document.getElementById("delete-toast");
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
};

const saveButton = document.getElementById("savebtn");
saveButton.addEventListener("click", saveFunction);

const resetButton = document.getElementById("delbtn");
resetButton.addEventListener("click", deleteFunction);
