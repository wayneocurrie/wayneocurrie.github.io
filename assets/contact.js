const form = document.querySelector("form");
form.hidden = false;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const subject = document.querySelector("#service").value;
  const reply = document.querySelector("#reply").value.trim();
  const body =
    document.querySelector("#requirements").value +
    (reply ? "\r\n\r\nPreferred contact: " + reply : "");
  location.href =
    document.querySelector("#email").href +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
