// Sensor thresholds for spoilage detection
const THRESHOLDS = {
    temperature: { min: 2, max: 30, critical_min: -5, critical_max: 50 },
    turbidity: { good: 5, warning: 100 },
    conductivity: { min: 1400, max: 1800, acceptable_range: 300 },
    mq4_gas: { good: 300, warning: 500 },
    ph: { min: 6.5, max: 6.8, acceptable_range: 0.5 }
};

// Data storage for charts (keep last 20 readings)
const sensorData = {
    timestamps: [],
    temperature: [],
    turbidity: [],
    conductivity: [],
    mq4_gas: [],
    ph: [],
    spoilageScores: []
};

let socket;
let reconnectTimer;
let charts = {};
const MAX_DATA_POINTS = 20;

// DOM elements
const tempValue = document.getElementById('tempValue');
const turbidityValue = document.getElementById('turbidityValue');
const conductivityValue = document.getElementById('conductivityValue');
const gasValue = document.getElementById('gasValue');
const phValue = document.getElementById('phValue');
const rValue = document.getElementById('rValue');
const gValue = document.getElementById('gValue');
const bValue = document.getElementById('bValue');

const tempStatus = document.getElementById('tempStatus');
const turbidityStatus = document.getElementById('turbidityStatus');
const conductivityStatus = document.getElementById('conductivityStatus');
const gasStatus = document.getElementById('gasStatus');
const phStatus = document.getElementById('phStatus');

const mainStatusIcon = document.getElementById('mainStatusIcon');
const mainStatusText = document.getElementById('mainStatusText');
const mainStatusDesc = document.getElementById('mainStatusDesc');
const connStatus = document.getElementById('connStatus');
const colorPreview = document.getElementById('colorPreview');

const summaryElements = {
    temp: document.getElementById('summaryTemp'),
    turbidity: document.getElementById('summaryTurbidity'),
    conductivity: document.getElementById('summaryConductivity'),
    gas: document.getElementById('summaryGas'),
    ph: document.getElementById('summaryPh'),
    tempStatus: document.getElementById('summaryTempStatus'),
    turbidityStatus: document.getElementById('summaryTurbidityStatus'),
    conductivityStatus: document.getElementById('summaryConductivityStatus'),
    gasStatus: document.getElementById('summaryGasStatus'),
    phStatus: document.getElementById('summaryPhStatus')
};

// SVG Icons
const icons = {
    waiting: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    fresh: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
    spoiled: '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
};

// Initialize Chart.js instances
function initializeCharts() {
    const chartConfig = {
        type: 'line',
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#888', font: { size: 11 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#888', font: { size: 10 } },
                    grid: { color: 'rgba(200,200,200,0.1)' }
                },
                x: {
                    ticks: { color: '#888', font: { size: 10 } },
                    grid: { color: 'rgba(200,200,200,0.1)' }
                }
            }
        }
    };

    // Temperature Chart
    const tempCtx = document.getElementById('temperatureChart').getContext('2d');
    charts.temperature = new Chart(tempCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'Temperature (°C)',
                data: sensorData.temperature,
                borderColor: '#ff6b6b',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });

    // Turbidity Chart
    const turbCtx = document.getElementById('turbidityChart').getContext('2d');
    charts.turbidity = new Chart(turbCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'Turbidity (NTU)',
                data: sensorData.turbidity,
                borderColor: '#4ecdc4',
                backgroundColor: 'rgba(78, 205, 196, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });

    // Conductivity Chart
    const condCtx = document.getElementById('conductivityChart').getContext('2d');
    charts.conductivity = new Chart(condCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'Conductivity (µS/cm)',
                data: sensorData.conductivity,
                borderColor: '#ffd93d',
                backgroundColor: 'rgba(255, 217, 61, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });

    // MQ4 Gas Chart
    const gasCtx = document.getElementById('gasChart').getContext('2d');
    charts.gas = new Chart(gasCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'MQ4 Gas (ppm)',
                data: sensorData.mq4_gas,
                borderColor: '#95e1d3',
                backgroundColor: 'rgba(149, 225, 211, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });

    // pH Chart
    const phCtx = document.getElementById('phChart').getContext('2d');
    charts.ph = new Chart(phCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'pH Level',
                data: sensorData.ph,
                borderColor: '#a8e6cf',
                backgroundColor: 'rgba(168, 230, 207, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });

    // Overall Spoilage Score Chart
    const scoreCtx = document.getElementById('overallSpoilageChart').getContext('2d');
    charts.spoilage = new Chart(scoreCtx, {
        ...chartConfig,
        data: {
            labels: sensorData.timestamps,
            datasets: [{
                label: 'Spoilage Risk Score (%)',
                data: sensorData.spoilageScores,
                borderColor: '#ff725c',
                backgroundColor: 'rgba(255, 114, 92, 0.1)',
                tension: 0.3,
                fill: true
            }]
        }
    });
}

function calculateSensorScores(data) {
    const scores = {};
    
    // Temperature score
    if (data.temperature < THRESHOLDS.temperature.min || data.temperature > THRESHOLDS.temperature.max) {
        scores.temperature = Math.min(100, Math.abs(data.temperature - 16) * 5);
    } else {
        scores.temperature = 0;
    }
    
    // Turbidity score
    scores.turbidity = Math.min(100, (data.turbidity / THRESHOLDS.turbidity.warning) * 100);
    
    // Conductivity score
    const condDiff = Math.abs(data.conductivity - 1600);
    scores.conductivity = Math.min(100, (condDiff / THRESHOLDS.conductivity.acceptable_range) * 100);
    
    // Gas score
    scores.mq4_gas = Math.min(100, (data.mq4_gas / THRESHOLDS.mq4_gas.warning) * 100);
    
    // pH score
    const phDiff = Math.abs(data.ph - 6.65);
    scores.ph = Math.min(100, (phDiff / THRESHOLDS.ph.acceptable_range) * 100);
    
    // Color score (TCS3200 sensor)
    const r = data.r || 0;
    const g = data.g || 0;
    const b = data.b || 0;
    const rgRatio = (r + g) / Math.max(1, b);
    const rgbSum = r + g + b;
    
    if (rgbSum < 50) {
        scores.color = 30;
    } else if (rgRatio > 3) {
        scores.color = Math.min(100, (rgRatio - 1) * 20);
    } else {
        scores.color = 0;
    }
    
    return scores;
}

function calculateMilkCondition(data) {
    const scores = calculateSensorScores(data);
    const avgScore = (scores.temperature + scores.turbidity + scores.conductivity + scores.mq4_gas + scores.ph + scores.color) / 6;
    
    return {
        score: avgScore,
        isSpoiled: data.spoiled || (avgScore > 50),
        confidence: Math.round(avgScore),
        scores: scores
    };
}

function getStatusBadge(value, threshold) {
    if (typeof threshold === 'object') {
        if (value >= threshold.min && value <= threshold.max) return '✓ Good';
        return '⚠ Warning';
    } else if (typeof threshold === 'number') {
        return value <= threshold ? '✓ Good' : '⚠ Warning';
    }
    return '--';
}

function updateUI(data) {
    const now = new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    sensorData.timestamps.push(now);
    sensorData.temperature.push(data.temperature);
    sensorData.turbidity.push(data.turbidity);
    sensorData.conductivity.push(data.conductivity);
    sensorData.mq4_gas.push(data.mq4_gas);
    sensorData.ph.push(data.ph);
    
    if (sensorData.timestamps.length > MAX_DATA_POINTS) {
        sensorData.timestamps.shift();
        sensorData.temperature.shift();
        sensorData.turbidity.shift();
        sensorData.conductivity.shift();
        sensorData.mq4_gas.shift();
        sensorData.ph.shift();
        sensorData.spoilageScores.shift();
    }
    
    const milkCondition = calculateMilkCondition(data);
    sensorData.spoilageScores.push(milkCondition.confidence);
    
    // Update numerical metrics
    tempValue.innerText = data.temperature.toFixed(1);
    turbidityValue.innerText = data.turbidity.toFixed(1);
    conductivityValue.innerText = data.conductivity.toFixed(0);
    gasValue.innerText = data.mq4_gas;
    phValue.innerText = data.ph.toFixed(2);
    rValue.innerText = data.r;
    gValue.innerText = data.g;
    bValue.innerText = data.b;
    
    // Status indicators
    tempStatus.className = (data.temperature >= THRESHOLDS.temperature.min && data.temperature <= THRESHOLDS.temperature.max) ? 'status-dot good' : 'status-dot warning';
    turbidityStatus.className = (data.turbidity <= THRESHOLDS.turbidity.warning) ? 'status-dot good' : 'status-dot warning';
    conductivityStatus.className = (Math.abs(data.conductivity - 1600) < 200) ? 'status-dot good' : 'status-dot warning';
    gasStatus.className = (data.mq4_gas <= THRESHOLDS.mq4_gas.good) ? 'status-dot good' : 'status-dot warning';
    phStatus.className = (data.ph >= THRESHOLDS.ph.min && data.ph <= THRESHOLDS.ph.max) ? 'status-dot good' : 'status-dot warning';
    
    // Color preview box
    colorPreview.style.backgroundColor = `rgb(${data.r}, ${data.g}, ${data.b})`;
    colorPreview.style.border = `2px solid rgb(${255 - data.r}, ${255 - data.g}, ${255 - data.b})`;
    
    // Main Verdict Banner
    if (milkCondition.isSpoiled) {
        document.body.className = 'state-spoiled';
        mainStatusIcon.innerHTML = icons.spoiled;
        mainStatusText.innerText = '🚨 Milk is Spoiled';
        mainStatusDesc.innerText = `Spoilage Risk Score: ${milkCondition.confidence}% — Multiple sensors indicate spoilage parameters out of safety bounds.`;
    } else {
        document.body.className = 'state-fresh';
        mainStatusIcon.innerHTML = icons.fresh;
        mainStatusText.innerText = '✓ Milk is Fresh';
        mainStatusDesc.innerText = `Spoilage Risk Score: ${milkCondition.confidence}% — All multi-sensor readings are within safe consumption bounds.`;
    }
    
    // Summary table updates
    summaryElements.temp.innerText = data.temperature.toFixed(1) + '°C';
    summaryElements.turbidity.innerText = data.turbidity.toFixed(1) + ' NTU';
    summaryElements.conductivity.innerText = data.conductivity.toFixed(0) + ' µS/cm';
    summaryElements.gas.innerText = data.mq4_gas + ' ppm';
    summaryElements.ph.innerText = data.ph.toFixed(2);
    
    const setSummaryStatus = (el, text, isGood) => {
        el.innerText = text;
        el.className = isGood ? 'status-badge good' : 'status-badge warning';
    };
    
    setSummaryStatus(summaryElements.tempStatus, getStatusBadge(data.temperature, THRESHOLDS.temperature), data.temperature >= 2 && data.temperature <= 30);
    setSummaryStatus(summaryElements.turbidityStatus, getStatusBadge(data.turbidity, THRESHOLDS.turbidity.warning), data.turbidity <= 100);
    setSummaryStatus(summaryElements.conductivityStatus, getStatusBadge(data.conductivity, THRESHOLDS.conductivity), data.conductivity >= 1400 && data.conductivity <= 1800);
    setSummaryStatus(summaryElements.gasStatus, getStatusBadge(data.mq4_gas, THRESHOLDS.mq4_gas.good), data.mq4_gas <= 300);
    setSummaryStatus(summaryElements.phStatus, getStatusBadge(data.ph, THRESHOLDS.ph), data.ph >= 6.5 && data.ph <= 6.8);

    // Update Chart.js visuals
    Object.values(charts).forEach(chart => chart.update('none'));
}

function connectWebSocket() {
    socket = new WebSocket('ws://localhost:8765');
    
    socket.onopen = () => {
        console.log('Connected to Backend WebSocket Server');
        connStatus.className = 'connection-status connected';
        connStatus.innerHTML = '<span class="dot"></span> Live Stream Active';
    };
    
    socket.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data);
            updateUI(data);
        } catch (e) {
            console.error('Error parsing WebSocket message:', e);
        }
    };
    
    socket.onclose = () => {
        console.log('Disconnected from Backend. Attempting reconnect...');
        connStatus.className = 'connection-status';
        connStatus.innerHTML = '<span class="dot"></span> Reconnecting to ws://localhost:8765...';
        reconnectTimer = setTimeout(connectWebSocket, 3000);
    };
    
    socket.onerror = (err) => {
        console.error('WebSocket Error:', err);
        socket.close();
    };
}

document.addEventListener('DOMContentLoaded', () => {
    initializeCharts();
    connectWebSocket();
});
