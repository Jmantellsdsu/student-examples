let example = document.querySelectorAll(".example");

example.forEach(example => {
  example.addEventListener("click", event => {
    const active = document.querySelector(".example.active");
    if(active && active !== example ) {
      active.classList.toggle("active");
      active.nextElementSibling.style.maxHeight = 0;
    }
    example.classList.toggle("active");
    const reveal = example.nextElementSibling;
    if(example.classList.contains("active")){
      reveal.style.maxHeight = reveal.scrollHeight + "px";
    } else {
      reveal.style.maxHeight = 0;
    }
  })
})