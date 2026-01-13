let btn = document.getElementById("button");

  btn.addEventListener("mouseover", ()=> {
    btn.style.backgroundColor = "#203857";
    btn.style.color = "white";
  });

  btn.addEventListener("mouseout", ()=> {
    btn.style.backgroundColor = "#7092BE";
    btn.style.color = "white";
  });