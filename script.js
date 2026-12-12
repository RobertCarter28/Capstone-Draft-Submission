
/* =====================================
   ROBERT CARTER PORTFOLIO
   Main JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // ===================================
  // 1. AUTOMATIC FOOTER YEAR
  // ===================================

  const yearElements = document.querySelectorAll(".current-year");

  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });


  // ===================================
  // 2. MOBILE NAVIGATION
  // ===================================

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#nav-links");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    // Close menu when a navigation link is selected.

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
          "aria-label",
          "Open navigation menu"
        );

      });

    });

    // Close menu with Escape.

    menuButton.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute(
          "aria-label",
          "Open navigation menu"
        );
      }

    });

  }


  // ===================================
  // 3. PROJECT FILTERING
  // ===================================

  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.querySelector("#filter-status");

  if (filterButtons.length > 0 && projectCards.length > 0) {

    filterButtons.forEach(function (button) {

      button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        let visibleCount = 0;

        // Update active filter and keyboard state.

        filterButtons.forEach(function (filterButton) {

          const isSelected = filterButton === button;

          filterButton.classList.toggle("active", isSelected);

          filterButton.setAttribute(
            "aria-pressed",
            String(isSelected)
          );

        });

        // Show or hide matching projects.

        projectCards.forEach(function (card) {

          const category = card.dataset.category;

          const shouldShow =
            selectedCategory === "all" ||
            category === selectedCategory;

          card.hidden = !shouldShow;

          if (shouldShow) {
            visibleCount++;
          }

        });

        // Update accessible status message.

        if (filterStatus) {

          const categoryName =
            selectedCategory === "all"
              ? "all projects"
              : selectedCategory.replace("-", " ");

          filterStatus.textContent =
            "Showing " + visibleCount + " " +
            categoryName + ".";

        }

      });

    });

  }


  // ===================================
  // 4. CONTACT FORM VALIDATION
  // ===================================

  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {

    const formStatus = document.querySelector("#form-status");

    const fields = [
      {
        id: "name",
        errorId: "name-error",
        message: "Please enter your full name (at least 2 characters)."
      },
      {
        id: "email",
        errorId: "email-error",
        message: "Please enter a valid email address."
      },
      {
        id: "subject",
        errorId: "subject-error",
        message: "Please enter a subject (at least 3 characters)."
      },
      {
        id: "message",
        errorId: "message-error",
        message: "Please enter a message (at least 10 characters)."
      }
    ];

    function validateField(field) {

      const input = document.getElementById(field.id);
      const error = document.getElementById(field.errorId);

      if (!input || !error) {
        return true;
      }

      const value = input.value.trim();

      let isValid = true;

      if (value.length === 0) {
        isValid = false;
      } else if (!input.checkValidity()) {
        isValid = false;
      }

      // Extra email validation.

      if (field.id === "email" && isValid) {

        const emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        isValid = emailPattern.test(value);

      }

      // Display validation feedback.

      input.setAttribute(
        "aria-invalid",
        String(!isValid)
      );

      error.textContent = isValid ? "" : field.message;

      return isValid;

    }


    // Validate fields when the user leaves them.

    fields.forEach(function (field) {

      const input = document.getElementById(field.id);

      if (input) {

        input.addEventListener("blur", function () {
          validateField(field);
        });

        input.addEventListener("input", function () {

          if (input.getAttribute("aria-invalid") === "true") {
            validateField(field);
          }

        });

      }

    });


    // Validate the complete form on submission.

    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      let formIsValid = true;
      let firstInvalidField = null;

      fields.forEach(function (field) {

        const valid = validateField(field);

        if (!valid) {

          formIsValid = false;

          if (!firstInvalidField) {
            firstInvalidField =
              document.getElementById(field.id);
          }

        }

      });

      if (!formIsValid) {

        formStatus.textContent =
          "Please correct the highlighted fields before continuing.";

        formStatus.className = "form-status error";

        firstInvalidField.focus();

        return;

      }

      // Successful browser-side validation.

      formStatus.textContent =
        "Your message passed validation! This demonstration " +
        "does not send the message. Connect a form service to " +
        "receive submissions.";

      formStatus.className = "form-status success";

      formStatus.focus();

    });

  }

});
