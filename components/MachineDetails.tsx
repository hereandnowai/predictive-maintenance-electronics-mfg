import React, { useState, useEffect } from 'react';
import { Machine, MachineStatus, RootCauseAnalysis } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { getRootCauseAnalysis } from '../services/geminiService';
import { CheckIcon } from './icons/CheckIcon';
import { WarningIcon } from './icons/WarningIcon';

const Chart: React.FC<{ data: any[]; dataKey: string; color: string; unit: string; name: string }> = ({ data, dataKey, color, unit, name }) => (
    <div className="bg-gray-800 p-4 rounded-lg shadow-inner">
        <h4 className="text-lg font-semibold text-white mb-4">{name} ({unit})</h4>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="time" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" domain={['dataMin - 5', 'dataMax + 5']}/>
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }}
                        itemStyle={{ color: '#E5E7EB' }}
                        labelStyle={{ color: '#D1D5DB' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
);

const AnalysisSection: React.FC<{ analysis: RootCauseAnalysis }> = ({ analysis }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-inner">
        <h3 className="text-xl font-bold text-white mb-4">AI Root Cause Analysis</h3>
        <div className="space-y-6">
            <div>
                <h4 className="font-semibold text-lg text-brand-primary mb-2">Likely Cause</h4>
                <p className="text-gray-300">{analysis.likelyCause}</p>
            </div>
            <div>
                <h4 className="font-semibold text-lg text-brand-primary mb-2">Recommended Actions</h4>
                <ul className="space-y-2 list-disc list-inside text-gray-300">
                    {analysis.recommendedActions.map((action, index) => (
                        <li key={index}>{action}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-gray-400">Confidence</h4>
                <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
                    <div className="bg-status-healthy h-2.5 rounded-full" style={{ width: `${analysis.confidenceScore * 100}%` }}></div>
                </div>
                 <p className="text-right text-sm text-gray-400 mt-1">{(analysis.confidenceScore * 100).toFixed(0)}%</p>
            </div>
        </div>
    </div>
);

const LoadingSkeleton: React.FC = () => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-inner animate-pulse">
        <div className="h-6 bg-gray-700 rounded w-1/3 mb-6"></div>
        <div className="space-y-6">
            <div>
                <div className="h-5 bg-gray-700 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4 mt-2"></div>
            </div>
            <div>
                <div className="h-5 bg-gray-700 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            </div>
        </div>
    </div>
);


export const MachineDetails: React.FC<{ machine: Machine }> = ({ machine }) => {
    const [analysis, setAnalysis] = useState<RootCauseAnalysis | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        if (machine.status !== MachineStatus.Healthy) {
            setIsLoading(true);
            setAnalysis(null);
            const fetchAnalysis = async () => {
                const result = await getRootCauseAnalysis(machine);
                setAnalysis(result);
                setIsLoading(false);
            };
            fetchAnalysis();
        } else {
            setAnalysis(null);
            setIsLoading(false);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [machine.id, machine.status]);

    return (
        <div className="space-y-8">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Chart data={machine.sensorData} dataKey="temperature" color="#F59E0B" unit="°C" name="Temperature"/>
                        <Chart data={machine.sensorData} dataKey="vibration" color="#EF4444" unit="mm/s" name="Vibration"/>
                        <Chart data={machine.sensorData} dataKey="voltage" color="#FFDF00" unit="V" name="Voltage"/>
                        <Chart data={machine.sensorData} dataKey="current" color="#10B981" unit="A" name="Current"/>
                    </div>
                </div>
                <div className="lg:col-span-1 space-y-6">
                    {isLoading && <LoadingSkeleton />}
                    {analysis && !isLoading && <AnalysisSection analysis={analysis} />}
                     {machine.status === MachineStatus.Healthy && !isLoading && (
                        <div className="bg-gray-800 p-6 rounded-lg text-center flex flex-col items-center justify-center h-full">
                            <CheckIcon className="w-16 h-16 text-status-healthy mx-auto"/>
                            <h3 className="text-xl font-bold text-white mt-4">Machine Healthy</h3>
                            <p className="text-gray-400 mt-2">All systems are operating within normal parameters. No immediate action required.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};