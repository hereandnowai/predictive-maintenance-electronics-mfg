import React from 'react';
import { Machine, MachineStatus } from '../types';
import { MachineCard } from './MachineCard';

interface DashboardProps {
  machines: Machine[];
  onSelectMachine: (id: string) => void;
}

const KPI: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md">
        <p className="text-sm text-gray-400">{title}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ machines, onSelectMachine }) => {
    const criticalCount = machines.filter(m => m.status === MachineStatus.Critical).length;
    const warningCount = machines.filter(m => m.status === MachineStatus.Warning).length;

  return (
    <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPI title="Overall Efficiency (OEE)" value="87%" color="text-status-healthy" />
            <KPI title="Uptime" value="99.2%" color="text-status-healthy" />
            <KPI title="Machines at Risk" value={`${criticalCount + warningCount}`} color="text-status-warning" />
            <KPI title="Critical Alerts" value={`${criticalCount}`} color="text-status-critical" />
        </div>

        <div>
            <h2 className="text-2xl font-semibold text-white mb-4">Machine Status Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {machines.map(machine => (
                    <MachineCard key={machine.id} machine={machine} onSelectMachine={onSelectMachine} />
                ))}
            </div>
        </div>
    </div>
  );
};