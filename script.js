$(document).ready(function () {

    $("#appForm").on("submit", function (e) {
        let valid = true;

        $(".err").text("");

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let course = $("#course").val();

        if (name === "") {
            $('[data-for="name"]').text("Name is required");
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            $('[data-for="email"]').text("Enter a valid email");
            valid = false;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            $('[data-for="phone"]').text("Enter a 10-digit phone number");
            valid = false;
        }

        if (course === "") {
            $('[data-for="course"]').text("Please select a course");
            valid = false;
        }

        if (!valid) {
            e.preventDefault();
        }
    });

    $("#notes").on("input", function () {
        $("#count").text($(this).val().length + "/200");
    });

    $("#printBtn").on("click", function () {
        window.print();
    });

});