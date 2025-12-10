const navLinks = document.querySelectorAll(".nav-link");
const contents = document.querySelectorAll(".content");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(nav => nav.classList.remove("active"));

        
        link.classList.add("active");

        const selectedSection = link.dataset.section;

       
        contents.forEach(content => {
            content.classList.remove("active-content");
        });

        
        const activeContent = document.querySelector(
            `[data-content="${selectedSection}"]`
        );

        activeContent.classList.add("active-content");

    });

});
