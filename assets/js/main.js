const JOIN_BTN = document.getElementById("joinBtn");
const POPUP = document.getElementById("popupBox");
const POPUP_CLOSE = document.getElementById("popupClose");


      

JOIN_BTN.addEventListener("click", () => {
  POPUP.classList.remove("hide")
});

POPUP_CLOSE.addEventListener('click', () => {
    POPUP.classList.add("hide")
})
