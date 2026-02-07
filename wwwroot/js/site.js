// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$("#calcBtn").click(function () {
    if ($("#hours").val() < 0) {
        alert("please enter a valid amount of hours.");
    }
    else {
        $("#totalCost").val("$" + ($("#hours").val() * $("#price").val()));
    }
});