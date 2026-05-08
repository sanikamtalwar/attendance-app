// script.js

const eventsContainer = document.getElementById("eventsContainer");

function addEvent() {

  const eventName = document.getElementById("eventName").value;
  const eventDate = document.getElementById("eventDate").value;
  const eventLocation = document.getElementById("eventLocation").value;

  if (
    eventName === "" ||
    eventDate === "" ||
    eventLocation === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  const eventCard = document.createElement("div");

  eventCard.classList.add("event-card");

  eventCard.innerHTML = `
    <h3>${eventName}</h3>

    <p>📅 Date: ${eventDate}</p>

    <p>📍 Location: ${eventLocation}</p>

    <button class="delete-btn" onclick="deleteEvent(this)">
      Delete
    </button>
  `;

  eventsContainer.appendChild(eventCard);

  document.getElementById("eventName").value = "";
  document.getElementById("eventDate").value = "";
  document.getElementById("eventLocation").value = "";
}

function deleteEvent(button) {

  button.parentElement.remove();
}