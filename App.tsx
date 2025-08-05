import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { MachineDetails } from './components/MachineDetails';
import { Machine } from './types';
import { getMachines } from './services/machineService';

const App: React.FC = () => {
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(null);
  const [machines, setMachines] = useState<Machine[]>([]);
  const [activeView, setActiveView] = useState('dashboard');

  useEffect(() => {
    setMachines(getMachines());
  }, []);
  
  const handleSelectMachine = (id: string) => {
    setSelectedMachineId(id);
    setActiveView('machineDetails');
  };

  const handleBackToDashboard = () => {
    setSelectedMachineId(null);
    setActiveView('dashboard');
  };

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || null;

  return (
    <div className="flex h-screen bg-gray-900 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          machineName={selectedMachine?.name} 
          onBack={activeView === 'machineDetails' ? handleBackToDashboard : undefined} 
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-6 md:p-8">
          {activeView === 'dashboard' && <Dashboard machines={machines} onSelectMachine={handleSelectMachine} />}
          {activeView === 'machineDetails' && selectedMachine && <MachineDetails machine={selectedMachine} />}
          {(activeView === 'reports' || activeView === 'calendar' || activeView === 'settings') && (
              <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                      <h2 className="text-2xl font-bold text-gray-400">View Not Implemented</h2>
                      <p className="text-gray-500 mt-2">This view is a placeholder for future functionality.</p>
                       <button
                        onClick={handleBackToDashboard}
                        className="mt-6 px-4 py-2 bg-brand-primary text-brand-secondary font-bold rounded-lg hover:bg-yellow-300 transition-colors"
                      >
                        Back to Dashboard
                      </button>
                  </div>
              </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;