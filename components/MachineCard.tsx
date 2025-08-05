import React from 'react';
import { Machine, MachineStatus } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckIcon } from './icons/CheckIcon';
import { WarningIcon } from './icons/WarningIcon';
import { AlertIcon } from './icons/AlertIcon';

interface MachineCardProps {
  machine: Machine;
  onSelectMachine: (id: string) => void;
}

const statusConfig = {
    [MachineStatus.Healthy]: { color: 'text-status-healthy', bgColor: 'bg-green-500/10', icon: <CheckIcon className="w-5 h-5" /> },
    [MachineStatus.Warning]: { color: 'text-status-warning', bgColor: 'bg-yellow-500/10', icon: <WarningIcon className="w-5 h-5" /> },
    [MachineStatus.Critical]: { color: 'text-status-critical', bgColor: 'bg-red-500/10', icon: <AlertIcon className="w-5 h-5" /> },
};


export const MachineCard: React.FC<MachineCardProps> = ({ machine, onSelectMachine }) => {
  const { color, bgColor, icon } = statusConfig[machine.status];
  const latestTemp = machine.sensorData[machine.sensorData.length - 1].temperature;
  const latestVibration = machine.sensorData[machine.sensorData.length - 1].vibration;

  return (
    <div
      onClick={() => onSelectMachine(machine.id)}
      className="bg-gray-800 rounded-lg shadow-lg p-4 cursor-pointer hover:bg-gray-700/50 transition-all duration-200 border border-gray-700 hover:border-brand-primary"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-400">{machine.location}</p>
          <h3 className="font-bold text-lg text-white">{machine.name}</h3>
          <p className="text-sm text-gray-500">{machine.type}</p>
        </div>
        <div className={`flex items-center space-x-2 text-sm font-medium px-3 py-1 rounded-full ${color} ${bgColor}`}>
            {icon}
            <span>{machine.status}</span>
        </div>
      </div>

      <div className="mt-4 h-20">
         <ResponsiveContainer width="100%" height="100%">
            <LineChart data={machine.sensorData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <Tooltip 
                    contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '0.5rem' 
                    }} 
                    labelStyle={{ color: '#D1D5DB' }}
                />
                <Line type="monotone" dataKey="temperature" stroke="#F59E0B" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="vibration" stroke="#FFDF00" strokeWidth={2} dot={false} />
                <YAxis hide={true} domain={['dataMin - 10', 'dataMax + 10']} />
                <XAxis dataKey="time" hide={true} />
            </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-between text-sm text-gray-300">
        <div className="text-center">
            <p className="text-xs text-gray-500">Temp</p>
            <p className="font-semibold">{latestTemp}°C</p>
        </div>
        <div className="text-center">
            <p className="text-xs text-gray-500">Vibration</p>
            <p className="font-semibold">{latestVibration} mm/s</p>
        </div>
      </div>
    </div>
  );
};