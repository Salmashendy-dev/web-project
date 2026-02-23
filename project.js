document.addEventListener("DOMContentLoaded", function() {
    var submitBtn = document.getElementById("submitBtn");
    var feedbackInput = document.getElementById("feedback");
    var messageDiv = document.getElementById("message");

    submitBtn.addEventListener("click", function() {
        if (feedbackInput.value.trim() !== "") {
            messageDiv.textContent = "Thank You For Your FeedBack!";
            feedbackInput.value = "";
        } else {
            messageDiv.textContent = "Please Give Us Your FeedBack";
        }
    });
});