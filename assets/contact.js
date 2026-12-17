const form = document.querySelector("form");
form.hidden = false;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const subject = document.querySelector("#service").value;
  const body =
    document.querySelector("#requirements").value +
    "\r\n\r\nPreferred contact: " +
    document.querySelector("#reply").value;
  location.href =
    document.querySelector("#email").href +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
