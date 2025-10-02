    // Array of possible food texts
    const foods = [
      "User Experience",
      "User Interface",
      "Graphic/Visual",
      "Video",
      "Presentation",
      "User Research",
      "Usability Testing",
    ];

    const textElement = document.getElementById("foodText");
    const button = document.getElementById("changeBtn");

    button.addEventListener("click", () => {
      const randomFood = foods[Math.floor(Math.random() * foods.length)];
      textElement.textContent = randomFood;
    });
  
    
   
for (let i = 0; i < sections.length; i++) {
      const sectionTop = sections[i].offsetTop;
      if (sectionTop > currentScroll) {
        // Scroll to the next section smoothly
        window.scrollTo({
          top: sectionTop,
          behavior: "smooth"
        });
        break;
      }
    }
