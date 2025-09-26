document.addEventListener("DOMContentLoaded", () => {
  fetch("files.php")
    .then(response => response.text())
    .then(data => {
      document.getElementById("fileList").innerHTML = data;
    });
});