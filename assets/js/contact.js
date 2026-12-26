const message = document.getElementById("message");
const counter = document.getElementById("message-count");
const limit = Number(message.dataset.limit);

function updateCount() {
  // Textareas normalize newlines. Match the remaining cleanup in the Worker.
  const text = message.value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  const length = [...text].length;
  counter.textContent = length + " / " + limit;
  message.setCustomValidity(length > limit ? message.dataset.tooLong : "");
}

message.addEventListener("input", updateCount);
updateCount();
