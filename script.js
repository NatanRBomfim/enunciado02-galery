!(function () {
  "use strict";

  const textInput = document.querySelector(".input--galery");
  const h2 = document.querySelectorAll("h2");
  const btnSearch = document.querySelector(".search--btn");
  const galery = document.querySelector(".grid__galery");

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
      const cardImg = text.parentElement.parentElement;

      if (textContent === "") {
        check = true;
        cardImg.style.display = "block";
        return;
      }
      if (textContent === textItem) {
        check = true;
        cardImg.style.display = "block";
      } else {
        cardImg.style.display = "none";
      }
    });

    if (!check) {
      div.style.display = "block";
      galery.style.display = "none";
    } else {
      div.style.display = "none";
      galery.style.display = "grid";
    }
  }
})();
