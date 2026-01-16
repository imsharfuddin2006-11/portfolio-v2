document.addEventListener("DOMContentLoaded", function () {
  const skills = document.querySelectorAll(".skill");
  skills.forEach(function (item) {
    item.addEventListener("click", function () {
      console.log("Opened: " + item.innerText);
    });
  });
});
