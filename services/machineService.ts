
import { Machine, MachineStatus, SensorDataPoint, MaintenanceLog } from '../types';

const MACHINE_TYPES = ['SMT Machine', 'Reflow Oven', 'AOI System', 'Wave Solder', 'Conveyor Belt'];
const LOCATIONS = ['Line A', 'Line B', 'Line C', 'Assembly', 'Testing Bay'];

const generateSensorData = (status: MachineStatus): SensorDataPoint[] => {
  const data: SensorDataPoint[] = [];
  const now = new Date();
  for (let i = 10; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60000); // 5 minute intervals
    let vibration = 2 + Math.random() * 2; // Normal: 2-4
    let temperature = 60 + Math.random() * 10; // Normal: 60-70
    let voltage = 220 + (Math.random() - 0.5) * 5; // Normal: 217.5-222.5
    let current = 15 + Math.random() * 2; // Normal: 15-17

    if (status === MachineStatus.Warning) {
      vibration += 2 + Math.random(); // Elevated
      temperature += 15 + Math.random() * 5; // Elevated
    } else if (status === MachineStatus.Critical) {
      vibration += 4 + Math.random() * 2; // High
      temperature += 25 + Math.random() * 10; // High
      voltage -= 5 + Math.random() * 5; // Dropping
    }
    
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      vibration: parseFloat(vibration.toFixed(2)),
      temperature: parseFloat(temperature.toFixed(2)),
      voltage: parseFloat(voltage.toFixed(2)),
      current: parseFloat(current.toFixed(2)),
    });
  }
  return data;
};

const generateMaintenanceHistory = (): MaintenanceLog[] => {
  return [
    { date: '2024-06-15', technician: 'J. Doe', notes: 'Replaced bearing unit A-12.' },
    { date: '2024-03-02', technician: 'A. Smith', notes: 'Routine calibration and cleaning.' },
  ];
};

const MOCK_MACHINES: Machine[] = Array.from({ length: 12 }, (_, i) => {
  const rand = Math.random();
  const status = rand < 0.6 ? MachineStatus.Healthy : rand < 0.9 ? MachineStatus.Warning : MachineStatus.Critical;
  const type = MACHINE_TYPES[i % MACHINE_TYPES.length];

  return {
    id: `machine-${i + 1}`,
    name: `${type} #${i + 1}`,
    type: type,
    status: status,
    location: LOCATIONS[i % LOCATIONS.length],
    sensorData: generateSensorData(status),
    maintenanceHistory: generateMaintenanceHistory(),
  };
});

export const getMachines = (): Machine[] => {
  // Regenerate sensor data on each call to simulate live data
  return MOCK_MACHINES.map(machine => ({
      ...machine,
      sensorData: generateSensorData(machine.status)
  }));
};

export const getMachineById = (id: string): Machine | undefined => {
    const machine = MOCK_MACHINES.find(m => m.id === id);
    if (!machine) return undefined;
    // Regenerate data for freshness
    return { ...machine, sensorData: generateSensorData(machine.status) };
};
