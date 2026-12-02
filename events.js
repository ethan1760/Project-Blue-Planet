
const eventForm = document.getElementById("eventForm");
const locationType = document.getElementById("locationType");
const locationBox = document.getElementById("specificLocationBox");
const eventLocation = document.getElementById("eventLocation");
const eventBoard = document.getElementById("eventBoard");
const formMessage = document.getElementById("formMessage");
const eventDate = document.getElementById("eventDate");

// Don't allow dates in the past
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

eventDate.min = localToday;

// Show the public-location field when needed
locationType.addEventListener("change", () => {
  const needsLocation = locationType.value === "Public location";

  locationBox.hidden = !needsLocation;
  eventLocation.required = needsLocation;
});

// Load locally saved proposals
function loadProposals() {
  const proposals = JSON.parse(
    localStorage.getItem("bluePlanetProposals") || "[]"
  );

  eventBoard.innerHTML = "";

  if (proposals.length === 0) {
    eventBoard.innerHTML = `
      <div class="empty-events">
        <h3>Our community is just getting started!</h3>
        <p>Be one of the first to propose an event.</p>
      </div>
    `;
    return;
  }

  proposals.forEach(event => {
    const card = document.createElement("div");
    card.className = "event-card";

    const title = document.createElement("h3");
    title.textContent = event.name;

    const description = document.createElement("p");
    description.textContent = event.description;

    const status = document.createElement("p");
    status.textContent = "Status: Awaiting adult review";

    card.append(title, description, status);
    eventBoard.appendChild(card);
  });
}

eventForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("eventName").value.trim();
  const description = document.getElementById("eventDescription").value.trim();
  const date = eventDate.value;
  const time = document.getElementById("eventTime").value;
  const category = document.getElementById("eventCategory").value;
  const locationChoice = locationType.value;

  const place = locationChoice === "Neighborhood"
    ? "Neighborhood location (exact meeting point to be confirmed)"
    : eventLocation.value.trim();

  if (!name || !description || !date || !time ||
      !category || !locationChoice || !place) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  if (date < localToday) {
    formMessage.textContent = "Please choose a future date.";
    return;
  }

  const proposal = {
    name,
    description,
    date,
    time,
    category,
    locationChoice,
    place,
    status: "Pending adult review"
  };

  const proposals = JSON.parse(
    localStorage.getItem("bluePlanetProposals") || "[]"
  );

  proposals.push(proposal);

  localStorage.setItem(
    "bluePlanetProposals",
    JSON.stringify(proposals)
  );

  formMessage.textContent =
    "Your proposal has been saved on this device and is awaiting review.";

  eventForm.reset();
  locationBox.hidden = true;
  eventLocation.required = false;

  loadProposals();
});

loadProposals();

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});
