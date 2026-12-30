const yearElements = document.querySelectorAll(".ms-year");

yearElements.forEach(function (yearElement) {
    yearElement.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".ms-menu-toggle");
const menu = document.querySelector("#ms-main-navigation");
const navbar = document.querySelector(".ms-navbar");

function closeMenu() {
    if (menu.classList.contains("collapsing")) {
        menu.addEventListener("shown.bs.collapse", closeMenu, { once: true });
    } else if (menu.classList.contains("show")) {
        bootstrap.Collapse.getInstance(menu).hide();
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
    }
});

document.addEventListener("click", function (event) {
    if (!navbar.contains(event.target) || event.target.closest("a")) {
        closeMenu();
    }
});

document.addEventListener("focusin", function (event) {
    if (!navbar.contains(event.target)) {
        closeMenu();
    }
});

const enquiryForm = document.querySelector(".ms-enquiry-form");

if (enquiryForm) {
    const enquiryName = document.querySelector("#enquiry-name");
    const enquiryEmail = document.querySelector("#enquiry-email");
    const enquiryTopic = document.querySelector("#enquiry-topic");
    const enquiryMessage = document.querySelector("#enquiry-message");
    const formStatus = document.querySelector("#ms-form-status");
    const preparedBox = document.querySelector("#ms-prepared-box");
    const preparedMessage = document.querySelector("#ms-prepared-message");
    const prepareButton = document.querySelector("#ms-prepare-enquiry");
    const copyButton = document.querySelector("#ms-copy-enquiry");

    enquiryMessage.value = "";
    preparedMessage.value = "";

    prepareButton.addEventListener("click", function () {
        enquiryForm.classList.add("was-validated");

        enquiryName.setCustomValidity(
            enquiryName.value.trim() === "" ? "Enter your name." : ""
        );
        enquiryMessage.setCustomValidity(
            enquiryMessage.value.trim() === "" ? "Enter a short message." : ""
        );

        if (!enquiryForm.checkValidity()) {
            enquiryForm.reportValidity();
            formStatus.textContent = "Please check the required fields and try again.";
            formStatus.hidden = false;
            return;
        }

        preparedMessage.value =
            "Name: " + enquiryName.value.trim() + "\n" +
            "Reply email: " + enquiryEmail.value.trim() + "\n" +
            "Topic: " + enquiryTopic.value + "\n\n" +
            enquiryMessage.value.trim();

        preparedBox.hidden = false;
        formStatus.textContent =
            "Your enquiry is ready. This static website does not send messages. Copy the text and use the gym's published contact method.";
        formStatus.hidden = false;
    });

    copyButton.addEventListener("click", function () {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(preparedMessage.value)
                .then(function () {
                    formStatus.textContent = "The enquiry text was copied. It has not been sent.";
                })
                .catch(function () {
                    preparedMessage.select();
                    formStatus.textContent = "Select and copy the enquiry text. It has not been sent.";
                });
        } else {
            preparedMessage.select();
            formStatus.textContent = "Select and copy the enquiry text. It has not been sent.";
        }
    });
}