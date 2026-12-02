/* SIDEBAR TOGGLE */

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sideNav");
    const toggle = document.getElementById("menuToggle");
    const backdrop = document.getElementById("sidebarBackdrop");

    const links = document.querySelectorAll(".side-link");
    const panels = document.querySelectorAll("[data-page-panel]");

    // Tablets and phones (matches the CSS breakpoint):
    // the sidebar slides over the content instead of pushing it.
    const smallScreen = window.matchMedia("(max-width: 1024px)");

    // OPEN SIDEBAR
    function openSidebar() {
        sidebar.classList.remove("closed");
        toggle.classList.remove("closed");
        document.body.classList.remove("sidebar-closed");
        backdrop.classList.toggle("show", smallScreen.matches);

        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close sidebar");
    }

    // CLOSE SIDEBAR
    function closeSidebar() {
        sidebar.classList.add("closed");
        toggle.classList.add("closed");
        document.body.classList.add("sidebar-closed");
        backdrop.classList.remove("show");

        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open sidebar");
    }

    // TOGGLE BUTTON
    toggle.addEventListener("click", function () {

        if (sidebar.classList.contains("closed")) {
            openSidebar();
        } else {
            closeSidebar();
        }

    });

    // TAP OUTSIDE THE SIDEBAR TO CLOSE (tablet and phone)
    backdrop.addEventListener("click", closeSidebar);

    // DISPLAY SELECTED CONTENT
    function showPage(page) {

        panels.forEach(function (panel) {

            const isActive =
                panel.getAttribute("data-page-panel") === page;

            panel.classList.toggle("active-page", isActive);

        });

        links.forEach(function (link) {

            const isActive =
                link.getAttribute("data-page") === page;

            link.classList.toggle("active", isActive);

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    // SIDEBAR MENU ITEMS
    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const page = link.getAttribute("data-page");

            showPage(page);

            history.replaceState(null, "", "#" + page);

            // Laptop: keep the sidebar open.
            // Tablet/phone: close it so the content is visible.
            if (smallScreen.matches) {
                closeSidebar();
            } else {
                openSidebar();
            }

        });

    });

    // INITIAL PAGE
    const validPages = [
        "profile",
        "education",
        "skills",
        "projects",
        "contact"
    ];

    const initialPage = location.hash.replace("#", "");

    showPage(
        validPages.includes(initialPage)
            ? initialPage
            : "profile"
    );

    // INITIAL SIDEBAR STATE
    // Open on laptop, closed on tablet/phone.
    if (smallScreen.matches) {
        closeSidebar();
    } else {
        openSidebar();
    }

    // WHEN THE SCREEN SIZE CHANGES (rotate device, resize window)
    function onScreenChange() {
        if (smallScreen.matches) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }

    if (smallScreen.addEventListener) {
        smallScreen.addEventListener("change", onScreenChange);
    } else {
        smallScreen.addListener(onScreenChange); // older Safari
    }

    // ESCAPE KEY CLOSES SIDEBAR
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSidebar();
        }

    });

});


/* AUTOMATIC AGE CALCULATION */

// Birthday: October 22, 2003

function updateAge() {

    const today = new Date();

    const birthYear = 2003;
    const birthMonth = 9; // October (0 = January)
    const birthDay = 22;

    let age = today.getFullYear() - birthYear;

    const birthdayHasPassed =
        today.getMonth() > birthMonth ||
        (
            today.getMonth() === birthMonth &&
            today.getDate() >= birthDay
        );

    if (!birthdayHasPassed) {
        age--;
    }

    document.getElementById("profileAge").textContent = age;

}

updateAge();


/* GMAIL */

const TO = "jordanabadierja@gmail.com";

const isTouch =
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (
        navigator.maxTouchPoints > 1 &&
        /Mac/i.test(navigator.platform)
    );

if (isTouch) {

    document.querySelectorAll(".mail-link").forEach(function (link) {

        link.href = "mailto:" + TO;
        link.removeAttribute("target");

    });

}


/* REQUEST PROJECT LOGIN */

function sendReq(nameId, coId) {

    const name = document.getElementById(nameId).value.trim();
    const company = document.getElementById(coId).value.trim();

    if (!name || !company) {

        alert("Please enter your name and company name.");

        return;
    }

    const subject =
        "Login request: IoT Crayfish Monitoring System";

    const body =
        "Hello Jordan,\n\n" +
        "I viewed your IoT Crayfish Monitoring System and would like the username and password.\n\n" +
        "Name: " + name + "\n" +
        "Company: " + company + "\n\n" +
        "Thank you.";

    if (isTouch) {

        location.href =
            "mailto:" + TO +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

    } else {

        window.open(
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            encodeURIComponent(TO) +
            "&su=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body),
            "_blank",
            "noopener"
        );

    }

}
