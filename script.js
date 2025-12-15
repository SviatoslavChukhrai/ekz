const paragraphs = document.querySelectorAll(".paras p");
const result = document.getElementById("result");

let totalClicks = 0;

paragraphs.forEach((p) => {
  p.addEventListener("click", () => {
    totalClicks += 1;
    result.value = totalClicks;
  });
});
