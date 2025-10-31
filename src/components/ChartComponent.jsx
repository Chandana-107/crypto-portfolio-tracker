import React from 'react';
import { Line } from 'react-chartjs-2';

const ChartComponent = ({ historicalData }) => {
    // Check if historicalData is available and has the expected structure
    if (!historicalData || !historicalData.prices) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">Chart data not available</p>
            </div>
        );
    }

    // Transform the data to match the expected format
    const transformedData = historicalData.prices.map(([timestamp, price]) => ({
        date: new Date(timestamp),
        price: price
    }));

    const data = {
        labels: transformedData.map(dataPoint => dataPoint.date),
        datasets: [
            {
                label: 'Price in USD',
                data: transformedData.map(dataPoint => dataPoint.price),
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: true,
            },
        ],
    };

    const options = {
        scales: {
            x: {
                type: 'time',
                time: {
                    unit: 'day',
                },
            },
            y: {
                beginAtZero: false,
            },
        },
    };

    return (
        <div className="chart-container">
            <Line data={data} options={options} />
        </div>
    );
};

export default ChartComponent;