// Disease Spread Chart
const spreadCtx = document.getElementById('spreadChart');

new Chart(spreadCtx, {
    type: 'line',
    data: {
        labels: ["Jan 1", "Jan 5", "Jan 10", "Jan 12"],
        datasets: [{
            label: "Infected Plants",
            data: [10, 15, 11, 5],
            borderWidth: 3,
            tension: 0.35
        }, {
            label: "Healthy Plants",
            data: [0, 0, 4, 10],
            borderWidth: 3,
            tension: 0.35
        }]
    }
});

const confidenceCtx = document.getElementById('confidenceChart');

new Chart(confidenceCtx, {
    type: 'bar',
    data: {
        labels: ["Confidence (%)"], // solo un eje común
        datasets: [
            {
                label: "Healthy",
                data: [97],
                backgroundColor: "#4CAF50"
            },
            {
                label: "Early Blight",
                data: [92],
                backgroundColor: "#FF9800"
            },
            {
                label: "Leaf Spot",
                data: [88],
                backgroundColor: "#F44336"
            },
            {
                label: "Rust",
                data: [75],
                backgroundColor: "#9C27B0"
            },
            {
                label: "Mosaic Virus",
                data: [60],
                backgroundColor: "#03A9F4"
            },
            {
                label: "Powdery Mildew",
                data: [45],
                backgroundColor: "#795548"
            },
            {
                label: "Downy Mildew",
                data: [30],
                backgroundColor: "#607D8B"
            }
        ]
    },
    options: {
        responsive: false,
        maintainAspectRatio: false
    }
});

function openModal() {
    document.getElementById("infoModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("infoModal").style.display = "none";
}

/* Datos de ejemplo */
const plantHistory = {
    1: [
        { date: "2025-01-12", status: "Early Blight detected", confidence: 92 },
    ],
    2: [
        { date: "2025-01-11", status: "Healthy", confidence: 88 }
    ],
    3: [
        { date: "2025-01-09", status: "Mosaic Virus detected", confidence: 45 }
    ]
};


function timeSince(dateString) {
    const now = new Date();
    const past = new Date(dateString);
    const diff = Math.floor((now - past) / (1000 * 60 * 60 * 24));

    if (diff < 1) return "Today";
    if (diff === 1) return "1 day ago";
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff/7)} weeks ago`;
    return `${Math.floor(diff/30)} months ago`;
}

function showPlantInfo() {
    const plantId = document.getElementById("plantSelect").value;
    const container = document.getElementById("plantInfo");

    const history = plantHistory[plantId];

    // Se toma el análisis más reciente
    const latest = history[0];

    const timeAgo = timeSince(latest.date);

    container.innerHTML = `
        <div class="result-item">
            <div class="result-date"><strong>Plant:</strong> Plant ${plantId}</div>
            <div class="result-date"><strong>Last analysis:</strong> ${latest.date}</div>
            <div class="result-status"><strong>Status:</strong> ${latest.status}</div>
            <div class="result-since"><strong>Time since analysis:</strong> ${timeAgo}</div>
        </div>
    `;
}



function getSeverity(status) {
    status = status.toLowerCase();

    if (status.includes("healthy")) return "healthy";

    if (status.includes("detected")) {
        if (
            status.includes("rust") ||
            status.includes("mildew") ||
            status.includes("spot")
        ) {
            return "warning"; // enfermedades leves/moderadas
        }
        return "danger"; // enfermedades más graves
    }
}

function showPlantInfo() {
    const plantId = document.getElementById("plantSelect").value;
    const container = document.getElementById("plantInfo");

    const history = plantHistory[plantId];
    const latest = history[0]; // el análisis más reciente

    const timeAgo = timeSince(latest.date);
    const severity = severityFromConfidence(latest.confidence);

    container.innerHTML = `
        <div class="result-item ${severity}">
            <div class="result-date"><strong>Plant:</strong> Plant ${plantId}</div>
            <div class="result-date"><strong>Last analysis:</strong> ${latest.date}</div>
            <div class="result-status">
                <strong>Status:</strong> 
                <span class="status-${severity}">${latest.status}</span>
            </div>
            <div class="result-status">
                <strong>AI Confidence:</strong> 
                <span class="status-${severity}">${latest.confidence}%</span>
            </div>
            <div class="result-since"><strong>Time since analysis:</strong> ${timeAgo}</div>
        </div>
    `;
}


function severityFromConfidence(conf) {
    if (conf >= 90) return "healthy";   // verde
    if (conf >= 70) return "mild";      // amarillo
    if (conf >= 50) return "warning";   // naranja
    return "danger";                    // rojo
}


function openModal() {
    document.getElementById("infoModal").style.display = "flex";
    showPlantInfo(); // Mostrar info apenas se abre
}

function closeModal() {
    document.getElementById("infoModal").style.display = "none";
}