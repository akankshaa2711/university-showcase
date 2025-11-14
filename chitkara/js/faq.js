document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".faq-tab");
  const categories = document.querySelectorAll(".faq-category");

  function activateTab(tabIndex) {
    tabs.forEach(t => t.classList.remove("activeFAQ"));
    tabs[tabIndex].classList.add("activeFAQ");

    categories.forEach((cat, index) => {
      const headers = cat.querySelectorAll(".accordion-headerFAQ");
      const bodies = cat.querySelectorAll(".accordion-body");

      if (index === tabIndex) {
        cat.classList.add("activeFAQ");

        // Reset all accordions and open the first one
        headers.forEach(h => h.classList.remove("activeFAQ"));
        bodies.forEach(b => b.classList.remove("open"));

        if (headers[0] && bodies[0]) {
          headers[0].classList.add("activeFAQ");
          bodies[0].classList.add("open");
        }
      } else {
        cat.classList.remove("activeFAQ");
      }
    });
  }

  // Load default tab (first)
  activateTab(0);

  // Tab click event
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      activateTab(idx);
    });
  });

  // Accordion toggle only within activeFAQ category
  document.querySelectorAll(".faq-content").forEach(content => {
    content.addEventListener("click", e => {
      const header = e.target.closest(".accordion-headerFAQ");
      if (!header) return;

      const parent = header.closest(".faq-category");
      if (!parent.classList.contains("activeFAQ")) return;

      parent.querySelectorAll(".accordion-headerFAQ").forEach(h => h.classList.remove("activeFAQ"));
      parent.querySelectorAll(".accordion-body").forEach(b => b.classList.remove("open"));

      header.classList.add("activeFAQ");
      const body = header.nextElementSibling;
      if (body) body.classList.add("open");
    });
  });
});



 // Only allow one category open at a time
document.querySelectorAll('.mobile-category-title').forEach(title => {
  title.addEventListener('click', () => {
    const parent = title.closest('.mobile-faq-category');

    // Close all categories
    document.querySelectorAll('.mobile-faq-category').forEach(cat => {
      if (cat !== parent) {
        cat.classList.remove('open');
        // Collapse all accordions inside
        cat.querySelectorAll('.accordion-headerFAQ').forEach(h => h.classList.remove('activeFAQ'));
        cat.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      }
    });

    // Toggle clicked category
    const isOpen = parent.classList.contains('open');
    parent.classList.toggle('open', !isOpen);

    // Auto-open first accordion inside newly opened category
    if (!isOpen) {
      const firstHeader = parent.querySelector('.accordion-headerFAQ');
      const firstBody = parent.querySelector('.accordion-body');

      // Reset others first
      parent.querySelectorAll('.accordion-headerFAQ').forEach(h => h.classList.remove('activeFAQ'));
      parent.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));

      if (firstHeader && firstBody) {
        firstHeader.classList.add('activeFAQ');
        firstBody.classList.add('open');
      }
    }
  });
});

// Accordion toggle per category
document.querySelectorAll('.accordion-headerFAQ').forEach(header => {
  header.addEventListener('click', () => {
    const wrapper = header.closest('.accordion-wrapper');

    // Skip if already activeFAQ
    if (header.classList.contains('activeFAQ')) return;

    // Collapse others in the same category
    wrapper.querySelectorAll('.accordion-headerFAQ').forEach(h => h.classList.remove('activeFAQ'));
    wrapper.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));

    // Expand current
    header.classList.add('activeFAQ');
    header.nextElementSibling.classList.add('open');
  });
});


