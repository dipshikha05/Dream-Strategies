function includeHTML(callback) {
  var elements = document.querySelectorAll("[include-html]");
  let total = elements.length;
  let loaded = 0;

  elements.forEach(function (el) {
    var file = el.getAttribute("include-html");
    fetch(file)
      .then(response => {
        if (!response.ok) return;
        return response.text();
      })
      .then(data => {
        el.innerHTML = data;
        loaded++;

        if (loaded === total && callback) {
          callback();
        }
      });
  });
}

includeHTML(function () {
 
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 2,
    spaceBetween: 10,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
  });
});
