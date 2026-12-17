/* =====================================================
   VINOD DENTAL CLINIC - interactions only.
   All cards are plain HTML/CSS; JS is used for the navbar,
   scroll reveal, back-to-top and the WhatsApp enquiry.
   ===================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var nav = document.querySelector(".vdc-nav");
  var collapseEl = document.getElementById("mainNav");
  var toTop = document.getElementById("backToTop");

  /* Navbar style + back-to-top visibility */
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Solid navbar background while the mobile menu is open; close it after a link tap */
  collapseEl.addEventListener("show.bs.collapse", function () { nav.classList.add("menu-open"); });
  collapseEl.addEventListener("hidden.bs.collapse", function () { nav.classList.remove("menu-open"); });
  collapseEl.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (collapseEl.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      }
    });
  });

  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Highlight the current section in the menu */
  var links = Array.prototype.slice.call(document.querySelectorAll(".vdc-nav .nav-link"));
  var map = {};
  links.forEach(function (l) { map[l.getAttribute("href").slice(1)] = l; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); });
          map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    /* Scroll reveal */
    var rev = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* Treatment "Enquire" links pre-select the treatment in the form */
  var select = document.getElementById("pTreatment");
  document.querySelectorAll("[data-treatment]").forEach(function (a) {
    a.addEventListener("click", function () { select.value = a.getAttribute("data-treatment"); });
  });

  /* Appointment enquiry -> WhatsApp (nothing is stored or confirmed automatically) */
  var form = document.getElementById("enquiryForm");
  var dateInput = document.getElementById("pDate");
  var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) { form.querySelector(":invalid").focus(); return; }
    var d = new Date(dateInput.value + "T00:00");
    var niceDate = d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var msg = "Hello Vinod Dental Clinic, I would like to enquire about an appointment.\n\n" +
      "Name: " + form.name.value.trim() + "\n" +
      "Mobile: " + form.mobile.value.trim() + "\n" +
      "Treatment: " + form.treatment.value + "\n" +
      "Preferred date: " + niceDate + "\n" +
      "Preferred time: " + form.time.value + "\n" +
      (form.message.value.trim() ? "Message: " + form.message.value.trim() : "");
    window.open("https://wa.me/919443727835?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
