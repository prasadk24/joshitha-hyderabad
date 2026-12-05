
  const activityAccordion = document.getElementById("schoolActivities");

  if (activityAccordion) {
    const activityItems = Array.from(activityAccordion.querySelectorAll(".accordion-item"));
    const desktopActivities = window.matchMedia("(min-width: 992px)");

    const syncActivityPanels = () => {
      activityItems.forEach((item, index) => {
        const button = item.querySelector(".accordion-button");
        const panel = item.querySelector(".accordion-collapse");
        const isExpanded = desktopActivities.matches || index === 0;

        panel.classList.toggle("show", isExpanded);
        button.classList.toggle("collapsed", !isExpanded);
        button.setAttribute("aria-expanded", String(isExpanded));
      });
    };

    syncActivityPanels();
    desktopActivities.addEventListener("change", syncActivityPanels);
  }

  const admissionStages = document.getElementById("admissionStages");
  const admissionNextButton = document.getElementById("admissionNextButton");
  const admissionPreviousButton = document.getElementById("admissionPreviousButton");
  const admissionSlides = admissionStages.querySelectorAll(".carousel-item");

  admissionPreviousButton.hidden = true;

  admissionStages.addEventListener("slid.bs.carousel", (event) => {
    admissionPreviousButton.hidden = event.relatedTarget === admissionSlides[0];
    admissionNextButton.hidden = event.relatedTarget === admissionSlides[admissionSlides.length - 1];
  });

  const infrastructureSlides = document.getElementById("infrastructureSlides");
  const infrastructureTabs = infrastructureSlides.querySelectorAll(".infrastructure-tab");
  const infrastructurePanels = infrastructureSlides.querySelectorAll(".infrastructure-carousel-inner > .carousel-item");
  const infrastructureControls = infrastructureSlides.querySelectorAll(".infrastructure-control");

  const syncInfrastructureTabs = (activeIndex) => {
    infrastructureTabs.forEach((tab, index) => {
      const isActive = index === activeIndex;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    infrastructurePanels.forEach((panel, index) => {
      panel.classList.toggle("active", index === activeIndex);
      panel.setAttribute("aria-hidden", String(index !== activeIndex));
    });
  };

  syncInfrastructureTabs(0);

  infrastructureTabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      syncInfrastructureTabs(index);
    });
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + direction + infrastructureTabs.length) % infrastructureTabs.length;
      infrastructureTabs[nextIndex].click();
      infrastructureTabs[nextIndex].focus();
    });
  });

  infrastructureControls.forEach((control) => {
    control.addEventListener("click", (event) => {
      event.preventDefault();
      const activeIndex = Array.from(infrastructurePanels).findIndex((panel) => panel.classList.contains("active"));
      const direction = control.dataset.infrastructureDirection === "next" ? 1 : -1;
      const nextIndex = (activeIndex + direction + infrastructureTabs.length) % infrastructureTabs.length;
      syncInfrastructureTabs(nextIndex);
    });
  });

  const joshithaLifeDropdown = document.getElementById("joshithaLifeDropdown");
  const aboutDropdown = document.getElementById("aboutDropdown");
  const futureReadyDropdown = document.getElementById("futureReadyDropdown");
  const academicsDropdown = document.getElementById("academicsDropdown");

  const joshithaLifeMenu = document.getElementById("joshithaLifeMenu");
  const aboutMenu = document.getElementById("aboutMenu");
  const futureReadyMenu = document.getElementById("futureReadyMenu");
  const academicsMenu = document.getElementById("academicsMenu");

  const joshithaLifeNavItem = joshithaLifeMenu.closest(".nav-item");
  const aboutNavItem = aboutMenu.closest(".nav-item");
  const futureReadyNavItem = futureReadyMenu.closest(".nav-item");
  const academicsNavItem = academicsMenu.closest(".nav-item");

  const joshithaLifeSectionLinks = Array.from(
    joshithaLifeDropdown.querySelectorAll('a.dropdown-item[href^="#"]:not([href="#"])')
  );

  const aboutSectionLinks = Array.from(
    aboutDropdown.querySelectorAll('a.dropdown-item[href^="#"]:not([href="#"])')
  );

  const futureReadySectionLinks = Array.from(
    futureReadyDropdown.querySelectorAll('a.dropdown-item[href^="#"]:not([href="#"])')
  );

  const academicsSectionLinks = Array.from(
    academicsDropdown.querySelectorAll('a.dropdown-item[href^="#"]:not([href="#"])')
  );

  let isUnsectionedLifeItemSelected = false;
  let isUnsectionedAboutItemSelected = false;
  let isUnsectionedFutureReadyItemSelected = false;
  let isUnsectionedAcademicsItemSelected = false;

  const sectionNavigationLinks = [
    ...document.querySelectorAll('#mainNavigation .nav-link[href^="#"]'),
    ...joshithaLifeSectionLinks,
    ...aboutSectionLinks,
    ...futureReadySectionLinks,
    ...academicsSectionLinks,
  ];
  const navigableSections = sectionNavigationLinks
    .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter(Boolean);
  const navigationBar = document.querySelector(".navbar");

  const updateActiveNavigation = () => {
    const activationLine = window.scrollY + navigationBar.offsetHeight + 24;
    let currentSection = navigableSections[0];
    let currentSectionTop = Number.NEGATIVE_INFINITY;

    navigableSections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;

      if (sectionTop <= activationLine && sectionTop > currentSectionTop) {
        currentSection = section;
        currentSectionTop = sectionTop;
      }
    });

    sectionNavigationLinks.forEach((link) => {
      const isCurrent = link.hash === `#${currentSection.id}`;
      link.classList.toggle("active", isCurrent);

      if (isCurrent) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const isLifeSection = joshithaLifeSectionLinks.some(
      (link) => link.hash === `#${currentSection.id}`
    );
    const isAboutSection = aboutSectionLinks.some(
      (link) => link.hash === `#${currentSection.id}`
    );
    const isFutureReadySection = futureReadySectionLinks.some(
      (link) => link.hash === `#${currentSection.id}`
    );
    const isAcademicsSection = academicsSectionLinks.some(
      (link) => link.hash === `#${currentSection.id}`
    );

    const isLifeActive = isLifeSection || isUnsectionedLifeItemSelected;
    joshithaLifeNavItem.classList.toggle("active", isLifeActive);
    joshithaLifeMenu.classList.toggle("active", isLifeActive);

    const isAboutActive = isAboutSection || isUnsectionedAboutItemSelected;
    aboutNavItem.classList.toggle("active", isAboutActive);
    aboutMenu.classList.toggle("active", isAboutActive);

    const isAcademicsActive = isAcademicsSection || isUnsectionedAcademicsItemSelected;
    academicsNavItem.classList.toggle("active", isAcademicsActive);
    academicsMenu.classList.toggle("active", isAcademicsActive);

    const isFutureReadyActive = isFutureReadySection || isUnsectionedFutureReadyItemSelected;
    futureReadyNavItem.classList.toggle("active", isFutureReadyActive);
    futureReadyMenu.classList.toggle("active", isFutureReadyActive);


    if (isLifeActive) {
      joshithaLifeMenu.setAttribute("aria-current", "location");
    } else {
      joshithaLifeMenu.removeAttribute("aria-current");
    }

    if (isAboutActive) {
      aboutMenu.setAttribute("aria-current", "location");
    } else {
      aboutMenu.removeAttribute("aria-current");
    }

    if (isFutureReadyActive) {
      futureReadyMenu.setAttribute("aria-current", "location");
    } else {
      futureReadyMenu.removeAttribute("aria-current");
    }

    if (isAcademicsActive) {
      academicsMenu.setAttribute("aria-current", "location");
    } else {
      academicsMenu.removeAttribute("aria-current");
    }
  };

  window.addEventListener("scroll", updateActiveNavigation, { passive: true });
  window.addEventListener("resize", updateActiveNavigation);
  updateActiveNavigation();

  const navigationCollapse = document.getElementById("mainNavigation");

  joshithaLifeDropdown.querySelectorAll("a.dropdown-item").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = decodeURIComponent(link.hash.slice(1));
      isUnsectionedLifeItemSelected = !document.getElementById(targetId);
      updateActiveNavigation();

      bootstrap.Dropdown.getOrCreateInstance(joshithaLifeMenu).hide();
    });
  });

  aboutDropdown.querySelectorAll("a.dropdown-item").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = decodeURIComponent(link.hash.slice(1));
      isUnsectionedAboutItemSelected = !document.getElementById(targetId);
      updateActiveNavigation();

      bootstrap.Dropdown.getOrCreateInstance(aboutMenu).hide();
    });
  });

  academicsDropdown.querySelectorAll("a.dropdown-item").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = decodeURIComponent(link.hash.slice(1));
      isUnsectionedAcademicsItemSelected = !document.getElementById(targetId);
      updateActiveNavigation();
      
      bootstrap.Dropdown.getOrCreateInstance(academicsMenu).hide();
    });
  });

  futureReadyDropdown.querySelectorAll("a.dropdown-item").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = decodeURIComponent(link.hash.slice(1));
      isUnsectionedFutureReadyItemSelected = !document.getElementById(targetId);
      updateActiveNavigation();

      bootstrap.Dropdown.getOrCreateInstance(futureReadyMenu).hide();
    });
  });

  navigationCollapse.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (!joshithaLifeDropdown.contains(link)) {
        isUnsectionedLifeItemSelected = false;
        updateActiveNavigation();
      }

      if (!aboutDropdown.contains(link)) {
        isUnsectionedAboutItemSelected = false;
        updateActiveNavigation();
      }

      if (!futureReadyDropdown.contains(link)) {
        isUnsectionedFutureReadyItemSelected = false;
        updateActiveNavigation();
      }

      if (!academicsDropdown.contains(link)) {
        isUnsectionedAcademicsItemSelected = false;
        updateActiveNavigation();
      }
      
      if (window.matchMedia("(max-width: 991.98px)").matches) {
        bootstrap.Collapse.getOrCreateInstance(navigationCollapse, { toggle: false }).hide();
      }
    });
  });

  const backToTopButton = document.getElementById("backToTop");

  const updateBackToTopVisibility = () => {
    backToTopButton.hidden = window.scrollY < 400;
  };

  backToTopButton.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  });

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

    function validateForm(){
        let student = document.forms["myForm"]["student"].value;
        let father = document.forms["myForm"]["parent"].value;
        let contact = document.forms["myForm"]["contact"].value;
        let dob = document.forms["myForm"]["dob"].value;
        let grade = document.forms["myForm"]["grade"].value;
        let message = document.forms["myForm"]["message"].value;
        if (student == "") {
            alert("Enter Student Name");
            return false;
        } else if (father == "") {
            alert("Enter Father Name");
            return false;
        } else if (contact == "") {
            alert("Enter Contact Number");
            return false;
        } else if (contact.length != 10) {
            alert("Please enter valid number");
            return false;
        }else if (dob == "") {
            alert("Enter Date of birth");
            return false;
        } else if (grade == "") {
            alert("Enter Class");
            return false;
        } else if (message == "") {
            alert("Enter Comments");
            return false;
        }
    }

    function isNumber(evt) {
        evt = (evt) ? evt : window.event;
        var charCode = (evt.which) ? evt.which : evt.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return false;
        }
        return true;
    }

    let enquiryResultMessage = "";
    if (window.location.hash === "#enquiry-success") {
      enquiryResultMessage = "Enquiry submitted successfully";
    } else if (window.location.hash === "#enquiry-fail") {
      enquiryResultMessage = "Enquiry submission failed";
    }

    if (enquiryResultMessage) {
      document.getElementById("enquiryResultModalMessage").textContent = enquiryResultMessage;
      bootstrap.Modal.getOrCreateInstance(document.getElementById("enquiryResultModal")).show();
    }
