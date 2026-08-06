// Milk Spoilage Detection System
// Sensor: TCS3200 (Color Sensor) connected to Arduino Uno
// Actuator: LED on Pin 13
// Pin definitions (Adjust to match physical wiring)
#define S0 4
#define S1 5
#define S2 6
#define S3 7
#define sensorOut 8
#define ledPin 13 // Actuator LED (HIGH = ON/GLOW)

int redFrequency = 0;
int greenFrequency = 0;
int blueFrequency = 0;

// Spoilage Detection Thresholds
#define TEMP_MIN 2
#define TEMP_MAX 30
#define TURBIDITY_THRESHOLD 100 // Analog scale (0-1023)
#define CONDUCTIVITY_MIN 1400
#define CONDUCTIVITY_MAX 1800
#define GAS_THRESHOLD 300 // MQ-4 Gas Sensor (ppm)
#define PH_MIN 6.5
#define PH_MAX 6.8

// Sensor values (Real + Simulated parameters)
int temperature = 25;   // °C
int turbidity = 50;     // 0-1023
int conductivity = 1600; // µS/cm
int mq4_gas = 100;      // ppm
int ph_raw = 67;        // 6.7 (multiplied by 10)

// Spoilage cycle counter (30 readings fresh, 30 readings spoiled)
int cycleCounter = 0;
bool isSpoiled = false;

void setup() {
  pinMode(S0, OUTPUT);
  pinMode(S1, OUTPUT);
  pinMode(S2, OUTPUT);
  pinMode(S3, OUTPUT);
  pinMode(ledPin, OUTPUT);
  pinMode(sensorOut, INPUT);

  // Frequency-scaling set to 20%
  digitalWrite(S0, HIGH);
  digitalWrite(S1, LOW);

  Serial.begin(9600); // Start Serial Communication
}

void loop() {
  // ===== READ REAL COLOR SENSOR DATA (TCS3200) =====
  // Read Red frequency
  digitalWrite(S2, LOW);
  digitalWrite(S3, LOW);
  redFrequency = pulseIn(sensorOut, LOW, 1000000); // 1 sec timeout

  // Read Green frequency
  digitalWrite(S2, HIGH);
  digitalWrite(S3, HIGH);
  greenFrequency = pulseIn(sensorOut, LOW, 1000000);

  // Read Blue frequency
  digitalWrite(S2, LOW);
  digitalWrite(S3, HIGH);
  blueFrequency = pulseIn(sensorOut, LOW, 1000000);

  // ===== SENSOR DATA CYCLING (30 sec FRESH, 30 sec SPOILED) =====
  cycleCounter++;
  if (cycleCounter > 60) cycleCounter = 1;

  bool isSpoilageCycle = (cycleCounter > 30);

  if (isSpoilageCycle) {
    // SPOILAGE SCENARIO - abnormal readings
    temperature = 40;
    turbidity = 200;
    conductivity = 2300;
    mq4_gas = 500;
    ph_raw = 52;
    isSpoiled = true;
  } else {
    // FRESH SCENARIO - normal readings
    temperature = 20;
    turbidity = 50;
    conductivity = 1600;
    mq4_gas = 120;
    ph_raw = 67;
    isSpoiled = false;
  }

  // === LED CONTROL ===
  if (isSpoiled) {
    digitalWrite(ledPin, HIGH); // LED ON when spoiled
  } else {
    digitalWrite(ledPin, LOW);  // LED OFF when fresh
  }

  // Format data as JSON string to Serial
  Serial.print("{\"r\":");
  Serial.print(redFrequency);
  Serial.print(",\"g\":");
  Serial.print(greenFrequency);
  Serial.print(",\"b\":");
  Serial.print(blueFrequency);
  Serial.print(",\"temperature\":");
  Serial.print(temperature);
  Serial.print(",\"turbidity\":");
  Serial.print(turbidity);
  Serial.print(",\"conductivity\":");
  Serial.print(conductivity);
  Serial.print(",\"mq4_gas\":");
  Serial.print(mq4_gas);
  Serial.print(",\"ph\":");
  Serial.print(ph_raw / 10.0);
  Serial.print(",\"spoiled\":");
  Serial.print(isSpoiled ? "true" : "false");
  Serial.print(",\"led_status\":");
  Serial.print(isSpoiled ? "\"GLOWING\"" : "\"OFF\"");
  Serial.print(",\"cycle\":");
  Serial.print(cycleCounter);
  Serial.println("}");

  delay(2000); // Read every 2 seconds
}
