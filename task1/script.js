// JavaScript for Task 1: Basics of Web Development

document.addEventListener('DOMContentLoaded', () => {
    // Select the interactive button
    const alertBtn = document.getElementById('alertBtn');
    
    // Add click event listener to trigger a standard browser alert
    if (alertBtn) {
        alertBtn.addEventListener('click', () => {
            alert('Hello! Welcome to my Task 1 Web Page.\n\nThis alert message is triggered by basic JavaScript interactivity as per the task requirements.');
        });
    }
});
