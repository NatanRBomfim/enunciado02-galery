!(function () {
  "use strict";

  const textInput = document.querySelector(".input--gallery");
  const h2 = document.querySelectorAll("h2");
  const btnSearch = document.querySelector(".search--btn");

  const div = document.createElement("div");
  const p = document.createElement("p");
  p.setAttribute("class", "error--msg");
  p.textContent = "Nenhuma imagem encontrada";

  div.appendChild(p);
  div.style.display = "none";

  document.querySelector(".search").after(div);

  btnSearch.addEventListener("click", function () {
    filterImg();
  });

  textInput.addEventListener("input", function () {
    filterImg();
  });

  function filterImg() {
    const textContent = textInput.value.trim();
    let check = false;
    h2.forEach((text) => {
      const textItem = text.textContent;
      let parent = text.parentElement.parentElement;

      if (textContent === "") {
        check = true;
        parent.style.display = "block";
        return;
      }
      if (textContent === textItem) {
        check = true;
        parent.style.display = "block";
      } else {
        parent.style.display = "none";
      }
    });

    if (!check) {
      div.style.display = "block";
      document.querySelector(".grid__gallery").style.display = "none";
    } else {
      div.style.display = "none";
      document.querySelector(".grid__gallery").style.display = "grid";
    }
  }
})();
