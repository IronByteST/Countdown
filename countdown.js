
"use strict";

const getElement = selector => document.querySelector(selector);

let timer;

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {

        // Cancel any previous interval timer
        clearInterval(timer);

        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;
        const messageLbl = getElement("#message");

        // Make sure user entered event and date
        if (eventName === "" || eventDateString === "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // Convert event date string to Date object
        const eventDate = new Date(eventDateString);

        if (eventDate.toString() === "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // Function to calculate and display countdown
        const updateCountdown = () => {

            const today = new Date();

            // Calculate seconds remaining
            let seconds = Math.floor(
                (eventDate.getTime() - today.getTime()) / 1000
            );

            // Check if event is in the past
            if (seconds < 0) {
                clearInterval(timer);
                messageLbl.textContent =
                    `${eventName} has already happened. (${eventDate.toDateString()})`;
                return;
            }

            // Calculate days, hours, minutes, and seconds
            const days = Math.floor(seconds / 86400);
            seconds %= 86400;

            const hours = Math.floor(seconds / 3600);
            seconds %= 3600;

            const minutes = Math.floor(seconds / 60);
            seconds %= 60;

            // Display countdown
            messageLbl.textContent =
                `${days} days, ${hours} hours, ` +
                `${minutes} minutes, ${seconds} seconds until ${eventName}! ` +
                `(${eventDate.toDateString()})`;

            // Stop timer when countdown reaches zero
            if (days === 0 && hours === 0 &&
                minutes === 0 && seconds === 0) {
                clearInterval(timer);
            }
        };

        // Display countdown immediately
        updateCountdown();

        // Update countdown every second
        timer = setInterval(updateCountdown, 1000);
    });

    // Set focus on first text box
    getElement("#event").focus();
});
