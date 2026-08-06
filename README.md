# Smart Milk Quality Monitoring & Spoilage Detection System

An **IoT-based multi-sensor milk quality assessment and real-time spoilage detection sentinel**. This system continuously measures physical and chemical properties of milk—such as temperature, pH, turbidity, electrical conductivity, gas concentration, and RGB color variation—to accurately classify milk condition as **Fresh** or **Spoiled**.

---

## Project Team (VIT Vellore)
* **ASHUTOSH** – 23BIT0165
* **ARUNIMA** – 23BIT0099
* **ARPAN SINHA** – 23BIT0046
* **BHUMI SINGH** – 23BIT0015

---

## Key Features
- **Multi-Sensor Data Fusion**: Combines 6 physicochemical parameters rather than relying on a single indicator for high accuracy.
- **TCS3200 Real Color Sensing**: Captures spectral color changes associated with bacterial degradation in milk.
- **Collective Spoilage Decision Logic**: Prevents false alarms by evaluating multi-parameter scoring (classified as spoiled when $\ge 4$ factors cross threshold).
- **Dual Operating Modes**:
  - **Hardware Mode**: Connects live to Arduino Uno over Serial (`COM7`).
  - **Simulation Mode**: Run full system without hardware using generated sensor telemetry.
- **Real-Time Web Dashboard**: Responsive dark-themed GUI featuring live WebSocket updates, Chart.js trends, threshold badges, and dynamic visual alerts.

---

## System Architecture

```
┌──────────────────────────────┐
│  Arduino Uno + TCS3200       │
│  & Multi-Sensor Module       │
└──────────────┬───────────────┘
               │  Serial USB (9600 Baud / JSON Packets)
               ▼
┌──────────────────────────────┐
│  Python Backend Server       │
│  (backend/server.py)         │
└──────────────┬───────────────┘
               │  WebSocket Stream (ws://localhost:8765)
               ▼
┌──────────────────────────────┐
│  Web Dashboard GUI           │
│  (http://localhost:8000)     │
└──────────────────────────────┘
```

---

## Hardware Components & Costs

| S.No | Component Name | Model / Spec | Pin / Connection | Purpose | Cost (₹) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Temperature Sensor | DS18B20 / TMP36 | Analog / Digital | Measures storage temperature | ₹150 |
| 2 | pH Sensor | pH-4502C | Analog Pin | Measures acidity levels | ₹450 |
| 3 | Gas Sensor | MQ-4 | Analog Pin | Detects spoilage emissions | ₹250 |
| 4 | Color Sensor | TCS3200 | Pins 4, 5, 6, 7, 8 | Detects milk color shift | ₹350 |
| 5 | Conductivity Sensor | SEN0169 | Analog Pin | Measures ionic concentration | ₹400 |
| 6 | Turbidity Sensor | TS-300B | Analog Pin | Detects milk clarity/clotting | ₹450 |
| 7 | Microcontroller | Arduino Uno R3 | USB Serial | Processes inputs & drives LED | ₹600 |
| 8 | Actuator LED | Red/RGB LED | Pin 13 | Visual alert for spoilage | ₹20 |
| 9 | Active Buzzer | 5V Buzzer | Digital Pin | Audio warning signal | ₹30 |
| 10 | Voice Module | DFPlayer Mini + Speaker | Serial TX/RX | Audible voice prompts | ₹250 |
| **Total** | | | | | **₹2,950** |

---

## Project Structure

```
smart-milk-sentinel/
├── arduino/
│   └── milk_spoilage.ino       # Arduino C++ firmware for TCS3200 & Serial JSON output
├── backend/
│   ├── server.py               # Python WebSocket backend server & Serial bridge
│   └── requirements.txt        # Backend dependencies (pyserial, websockets)
├── frontend/
│   ├── server.py               # Python static HTTP web server (Port 8000)
│   ├── index.html              # Dashboard HTML structure
│   ├── style.css               # Modern glassmorphic dark theme CSS
│   └── app.js                  # WebSocket client & live Chart.js rendering
├── src/                        # React / Vite alternative dashboard codebase
├── Embedded Systems and IoT Submission ..docx  # Complete project document report
└── README.md                   # System documentation
```

---

## Quick Start Guide

### Step 1: Install Python Dependencies
Open your terminal in the project directory and run:
```bash
pip install -r backend/requirements.txt
```

---

### Option A: Run in Simulation Mode (No Hardware Required)

You can run and test the complete system on your computer without connecting an Arduino:

1. **Start Backend in Simulation Mode**:
   ```bash
   python backend/server.py --simulate
   ```
   *(WebSocket server will start listening on `ws://localhost:8765`)*

2. **Start Frontend Web Server** (in a second terminal):
   ```bash
   python frontend/server.py
   ```
   *(HTTP server will start on `http://localhost:8000`)*

3. **Open Dashboard**:
   Open your browser and navigate to **`http://localhost:8000`**.

---

### Option B: Run with Arduino Hardware

1. **Upload Firmware to Arduino**:
   - Connect Arduino Uno via USB.
   - Open `arduino/milk_spoilage.ino` in the Arduino IDE.
   - Select your board (**Arduino Uno**) and COM Port (e.g. `COM7`).
   - Click **Upload**.

2. **Start Python Backend**:
   ```bash
   python backend/server.py COM7
   ```
   *(Replace `COM7` with your Arduino's COM port if different)*

3. **Start Frontend Server**:
   ```bash
   python frontend/server.py
   ```

4. **Open Dashboard**:
   Go to **`http://localhost:8000`** in your browser.

---

### Option C: Run React Dashboard

If you prefer using the React/Vite development server:
```bash
npm install
npm run dev
```
Open **`http://localhost:8080`** (or port displayed in terminal).

---

## Spoilage Decision Thresholds

| Parameter | Safe Range (Fresh) | Spoilage Threshold |
| :--- | :--- | :--- |
| **Temperature** | 2°C – 30°C | $< 2\text{°C}$ or $> 30\text{°C}$ |
| **Turbidity** | 0 – 100 NTU | $> 100\text{ NTU}$ |
| **Conductivity** | 1400 – 1800 µS/cm | $< 1400$ or $> 1800\text{ µS/cm}$ |
| **MQ-4 Gas** | 0 – 300 ppm | $> 300\text{ ppm}$ |
| **pH Level** | 6.5 – 6.8 | $< 6.5$ or $> 6.8$ |
| **RGB Color** | Normal White Spectrum | High Red/Green vs Blue ratio |

> **Classification Logic**: Milk is classified as **SPOILED** when 4 or more parameters cross critical bounds simultaneously, turning ON the Pin 13 LED actuator and raising visual dashboard alerts.
