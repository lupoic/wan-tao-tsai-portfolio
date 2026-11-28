const languageButtons = document.querySelectorAll(
  ".language-button"
);

const translatedElements = document.querySelectorAll(
  "[data-en][data-zh]"
);

function changeLanguage(language) {
  translatedElements.forEach(function (element) {
    element.textContent = element.dataset[language];
  });

  languageButtons.forEach(function (button) {
    const isActive = button.dataset.language === language;

    button.classList.toggle("active", isActive);
  });

  if (language === "zh") {
    document.documentElement.lang = "zh-Hant";
    document.title = "蔡宛陶｜奢侈品行銷作品集";
  } else {
    document.documentElement.lang = "en";
    document.title =
      "Wan-Tao Tsai | Luxury Marketing Portfolio";
  }

  localStorage.setItem("portfolioLanguage", language);
}

languageButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    changeLanguage(button.dataset.language);
  });
});

const savedLanguage =
  localStorage.getItem("portfolioLanguage") || "en";

changeLanguage(savedLanguage);