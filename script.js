const travelPlans = {
  Italy: {
    goal: "Travel to Italy successfully",
    tasks: [
      {
        title: "Prepare Documents",
        subtasks: [
          "Check passport validity",
          "Verify visa requirements",
          "Save digital copies of documents"
        ]
      },
      {
        title: "Book Transportation",
        subtasks: [
          "Search for flights",
          "Compare ticket prices",
          "Reserve plane tickets"
        ]
      },
      {
        title: "Reserve Accommodation",
        subtasks: [
          "Choose preferred cities",
          "Compare hotels or apartments",
          "Confirm reservation"
        ]
      },
      {
        title: "Plan Activities",
        subtasks: [
          "Research attractions",
          "Create itinerary",
          "Prepare travel budget"
        ]
      }
    ]
  },

  Japan: {
    goal: "Travel to Japan successfully",
    tasks: [
      {
        title: "Prepare Travel Documents",
        subtasks: [
          "Check passport",
          "Verify entry requirements",
          "Organize travel insurance"
        ]
      },
      {
        title: "Transportation Planning",
        subtasks: [
          "Book international flights",
          "Research train passes",
          "Plan airport transfers"
        ]
      },
      {
        title: "Accommodation Planning",
        subtasks: [
          "Research hotels",
          "Choose locations",
          "Reserve accommodations"
        ]
      },
      {
        title: "Cultural Preparation",
        subtasks: [
          "Learn basic phrases",
          "Research local customs",
          "Create sightseeing plan"
        ]
      }
    ]
  },

  Canada: {
    goal: "Travel to Canada successfully",
    tasks: [
      {
        title: "Documentation",
        subtasks: [
          "Check passport expiration",
          "Review visa requirements",
          "Prepare identification documents"
        ]
      },
      {
        title: "Flight Organization",
        subtasks: [
          "Search available flights",
          "Compare prices",
          "Purchase tickets"
        ]
      },
      {
        title: "Accommodation Setup",
        subtasks: [
          "Select destination city",
          "Book hotel",
          "Save reservation details"
        ]
      },
      {
        title: "Travel Preparation",
        subtasks: [
          "Check weather forecast",
          "Prepare luggage",
          "Create activity schedule"
        ]
      }
    ]
  }
};

const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultDiv = document.getElementById("result");

const stepIcons = ["🛂", "✈️", "🏨", "🗺️"];
const stepClasses = ["blue", "green", "orange", "purple"];

function generatePlan() {
  const destination = document.getElementById("destination").value;

  if (!destination) {
    resultDiv.innerHTML = `
      <div class="empty-state">
        Please select a destination first.
      </div>
    `;
    return;
  }

  const plan = travelPlans[destination];

  let output = `
    <div class="plan-box">
      <h3>Goal State</h3>

      <div class="goal-box">
        <span class="goal-icon">🎯</span>
        <p>${plan.goal}</p>
      </div>

      <h3>Planning Sequence</h3>
  `;

  plan.tasks.forEach((task, index) => {
    output += `
      <div class="task-card ${stepClasses[index]}">
        <div class="step-number">${index + 1}</div>
        <div class="step-icon">${stepIcons[index]}</div>

        <div class="task-content">
          <h4>Step ${index + 1}: ${task.title}</h4>
          <ul>
    `;

    task.subtasks.forEach(subtask => {
      output += `<li>${subtask}</li>`;
    });

    output += `
          </ul>
        </div>
      </div>
    `;
  });

  output += `
      <div class="planning-note">
        <span class="note-icon">ℹ️</span>
        <div>
          <h4>AI Planning Logic</h4>
          <p>
            The AI system decomposes a high-level goal into smaller actionable tasks,
            following a hierarchical planning strategy to achieve the goal state.
          </p>
        </div>
      </div>
    </div>
  `;

  resultDiv.innerHTML = output;
}

function resetPlanner() {
  document.getElementById("destination").value = "";

  resultDiv.innerHTML = `
    Select a destination and generate a travel plan.
  `;
}

generateBtn.addEventListener("click", generatePlan);
resetBtn.addEventListener("click", resetPlanner);