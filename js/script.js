var dateElement = document.getElementById("todayDate");
if (dateElement) {
  var today = new Date();
  dateElement.textContent = "Today is: " + today.toDateString();
}

var form = document.getElementById("bookingForm");
if (form) {
  form.onsubmit = function(event) {
    event.preventDefault();
    alert("Thank you for booking with Riyadh Auto Care! We will contact you soon.");
  };
}
