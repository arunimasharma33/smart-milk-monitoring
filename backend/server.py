import serial
import json
import asyncio
import websockets
import threading
import sys
import random
import math
import time

# --- CONFIGURATION ---
SERIAL_PORT = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'COM7'
BAUD_RATE = 9600
SIMULATION_MODE = '--simulate' in sys.argv

# Spoilage thresholds (must match Arduino)
TEMP_MIN, TEMP_MAX = 2, 30
TURBIDITY_THRESHOLD = 100
CONDUCTIVITY_MIN, CONDUCTIVITY_MAX = 1400, 1800
GAS_THRESHOLD = 300
PH_MIN, PH_MAX = 6.5, 6.8

# Global latest data
latest_data = {
    "r": 120, "g": 110, "b": 100,
    "temperature": 20.0, "turbidity": 50.0,
    "conductivity": 1600.0, "mq4_gas": 120, "ph": 6.7,
    "spoiled": False, "led_status": "OFF",
    "status": "Waiting for sensor data..."
}

# Shared state for RGB from Arduino
arduino_rgb = {"r": 120, "g": 110, "b": 100, "led_status": "OFF", "spoiled": False}
arduino_lock = threading.Lock()
iteration = 0

def determine_spoilage(temperature, turbidity, conductivity, mq4_gas, ph):
    """
    Collective spoilage detection — milk is spoiled only when MULTIPLE
    factors are simultaneously out of range (score >= 4 out of 5).
    A single bad reading does NOT trigger spoilage.
    """
    score = 0
    if temperature < TEMP_MIN or temperature > TEMP_MAX:
        score += 1
    if turbidity > TURBIDITY_THRESHOLD:
        score += 1
    if conductivity < CONDUCTIVITY_MIN or conductivity > CONDUCTIVITY_MAX:
        score += 1
    if mq4_gas > GAS_THRESHOLD:
        score += 1
    if ph < PH_MIN or ph > PH_MAX:
        score += 1
    
    return score >= 4

def generate_random_values(spoiled_flag):
    """Generate sensor values; spoilage driven by spoiled_flag."""
    global iteration
    iteration += 1
    if spoiled_flag:
        temperature = random.uniform(35, 45)
        turbidity = random.uniform(200, 400)
        conductivity = random.uniform(2000, 2500)
        mq4_gas = random.uniform(400, 600)
        ph = random.uniform(5.0, 5.8)
    else:
        temperature  = 18 + 5  * math.sin(iteration * 0.02) + random.uniform(-0.3, 0.3)
        turbidity    = 50 + 20 * math.sin(iteration * 0.05) + random.uniform(-2, 2)
        conductivity = 1600 + 80 * math.sin(iteration * 0.03) + random.uniform(-10, 10)
        mq4_gas      = 150 + 60 * math.sin(iteration * 0.07) + random.uniform(-5, 5)
        ph           = 6.65 + 0.05 * math.sin(iteration * 0.04) + random.uniform(-0.01, 0.01)
    
    # Clamp
    temperature = max(-5, min(50, temperature))
    turbidity = max(0, min(1023, turbidity))
    conductivity = max(0, min(3000, conductivity))
    mq4_gas = max(0, min(1024, mq4_gas))
    ph = max(0, min(14, ph))
    
    return {
        "temperature": round(temperature, 1),
        "turbidity": round(turbidity, 1),
        "conductivity": round(conductivity, 0),
        "mq4_gas": int(mq4_gas),
        "ph": round(ph, 2),
    }

def update_latest_data():
    """Merge Arduino RGB + sensor values and update latest_data."""
    global latest_data
    while True:
        with arduino_lock:
            r = arduino_rgb["r"]
            g = arduino_rgb["g"]
            b = arduino_rgb["b"]
            spoiled_from_arduino = arduino_rgb["spoiled"]
        
        vals = generate_random_values(spoiled_from_arduino)
        
        t = vals["temperature"]
        turb = vals["turbidity"]
        cond = vals["conductivity"]
        gas = vals["mq4_gas"]
        ph = vals["ph"]
        
        factors = {
            "temperature": t < TEMP_MIN or t > TEMP_MAX,
            "turbidity": turb > TURBIDITY_THRESHOLD,
            "conductivity": cond < CONDUCTIVITY_MIN or cond > CONDUCTIVITY_MAX,
            "mq4_gas": gas > GAS_THRESHOLD,
            "ph": ph < PH_MIN or ph > PH_MAX,
        }
        score = sum(factors.values())
        
        spoiled = spoiled_from_arduino or (score >= 4)
        latest_data = {
            "r": r, "g": g, "b": b,
            **vals,
            "spoiled": spoiled,
            "spoilage_score": score,
            "factors": factors,
            "led_status": "GLOWING" if spoiled else "OFF",
            "status": "🚨 SPOILAGE DETECTED!" if spoiled else "✅ Milk is Fresh"
        }
        
        status_str = "SPOILED" if spoiled else "FRESH"
        print(f"[{status_str:7}] RGB({r},{g},{b}) T:{vals['temperature']}°C pH:{vals['ph']} Gas:{vals['mq4_gas']}")
        time.sleep(2)

def read_from_serial():
    """Read RGB (and led/spoiled) from Arduino on Serial Port."""
    if SIMULATION_MODE:
        print("⚠ SIMULATION mode — generating simulated RGB & sensor readings")
        fake_rgb_loop()
        return
    try:
        ser = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
        print(f"✓ Connected to Arduino on {SERIAL_PORT}")
        while True:
            if ser.in_waiting > 0:
                line = ser.readline().decode('utf-8').strip()
                try:
                    data = json.loads(line)
                    with arduino_lock:
                        arduino_rgb["r"] = int(data.get("r", 120))
                        arduino_rgb["g"] = int(data.get("g", 110))
                        arduino_rgb["b"] = int(data.get("b", 100))
                        arduino_rgb["led_status"] = data.get("led_status", "OFF")
                        arduino_rgb["spoiled"] = bool(data.get("spoiled", False))
                    print(f"Arduino → RGB({arduino_rgb['r']},{arduino_rgb['g']},{arduino_rgb['b']}) LED:{arduino_rgb['led_status']}")
                except json.JSONDecodeError:
                    print(f"Invalid JSON received: {line}")
            time.sleep(0.1)
    except Exception as e:
        print(f"✗ Serial connection failed on {SERIAL_PORT}: {e}")
        print("  Falling back to simulated RGB. Run with --simulate to suppress warning.")
        fake_rgb_loop()

def fake_rgb_loop():
    """Fallback: simulate RGB when Arduino is not available."""
    cyc = 0
    while True:
        cyc += 1
        spoiled = (cyc % 60) >= 30
        if spoiled:
            r, g, b = random.randint(180, 220), random.randint(80, 120), random.randint(60, 100)
        else:
            r = int(120 + 40 * math.sin(cyc * 0.02))
            g = int(110 + 50 * math.cos(cyc * 0.02))
            b = int(100 - 20 * math.sin(cyc * 0.05))
            r, g, b = max(0, min(255, r)), max(0, min(255, g)), max(0, min(255, b))
        with arduino_lock:
            arduino_rgb["r"] = r
            arduino_rgb["g"] = g
            arduino_rgb["b"] = b
            arduino_rgb["spoiled"] = spoiled
            arduino_rgb["led_status"] = "GLOWING" if spoiled else "OFF"
        time.sleep(2)

async def websocket_handler(websocket):
    print("Frontend connected via WebSocket.")
    try:
        while True:
            await websocket.send(json.dumps(latest_data))
            await asyncio.sleep(1)
    except websockets.exceptions.ConnectionClosed:
        print("Frontend disconnected.")

async def start_websocket_server():
    async with websockets.serve(websocket_handler, "localhost", 8765):
        print("✓ WebSocket Server listening on ws://localhost:8765")
        await asyncio.Future()

if __name__ == "__main__":
    print("=" * 60)
    print("  DairyGuard — Milk Spoilage Detection Backend")
    print("=" * 60)
    print(f"  Serial Port  : {SERIAL_PORT}")
    print(f"  Baud Rate    : {BAUD_RATE}")
    print(f"  Sim Mode     : {SIMULATION_MODE}")
    print("=" * 60)
    
    # Thread 1: Read RGB from Arduino (or simulate)
    threading.Thread(target=read_from_serial, daemon=True).start()
    
    # Thread 2: Generate readings & merge with Arduino state
    threading.Thread(target=update_latest_data, daemon=True).start()
    
    try:
        asyncio.run(start_websocket_server())
    except KeyboardInterrupt:
        print("\nServer stopped by user.")
