const form = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const comment = document.getElementById("comment").value.trim();

  if (!name || !comment) return;

  const div = document.createElement("div");
  div.className = "comment";

  div.innerHTML = `
    <h4>${name}</h4>
    <p>${comment}</p>
  `;

  commentList.prepend(div);
  form.reset();
});
