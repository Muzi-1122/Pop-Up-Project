
let btn1 = document.getElementsByClassName("btn")[0];

btn1.addEventListener("click", () => {
  let popupContainer = document.createElement("div");
  popupContainer.classList.add("popup-container");

  let img = document.createElement("img");
  img.src = "tick.png";
  img.alt = "Success";

  let heading = document.createElement("h1");
  heading.textContent = "Congratulations";

  let para = document.createElement("p");
  para.textContent = "You have successfully added the details.";

  let button = document.createElement("button");
  button.classList.add("btn2");
  button.textContent = "OK";

 

  popupContainer.appendChild(img);
  popupContainer.appendChild(heading);
  popupContainer.appendChild(para);
  popupContainer.appendChild(button);

  document.body.appendChild(popupContainer);

  btn1.style.visibility = "hidden";


   button.addEventListener("click", () => {
    popupContainer.remove();
    btn1.style.visibility = "visible";
  });
});
