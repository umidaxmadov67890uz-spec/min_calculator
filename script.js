const btns = document.querySelectorAll(`.btn`);
const text = document.querySelector(".text");
let result = "";
const b = Math.m
btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const btnValue = e.target.innerText;
    if (
      text.innerText === "0" &&
      !btn.classList.contains("delete") &&
      !btn.classList.contains("btn-result")
    ) {
      text.textContent = btnValue;
      result = text.innerText;
    } else if (
      !btn.classList.contains("delete") &&
      !btn.classList.contains("btn-result")
    ) {
      text.textContent += btnValue;
      result = text.innerText;
    } else if (btn.classList.contains("delete")) {
      text.textContent = text.textContent.slice(0, -1);
      if (text.innerText.length === 0) {
        text.textContent = "0";
      }
      result = text.innerText;
    } else if (
      btn.classList.contains("btn-result") &&
      text.textContent[text.textContent.length - 1] > 0
    ) {
      result_FC(result);
    }
  });
});

function result_FC(n) {
  console.log(result);
  text.textContent = eval(n);
}
