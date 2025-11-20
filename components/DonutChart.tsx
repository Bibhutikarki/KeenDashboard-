
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Others', value: 45257 },
  { name: 'Mivy App', value: 2820 },
  { name: 'Leaf CRM', value: 7660 },
];

const COLORS = ['#A1A5B7', '#3E97FF', '#50CD89'];

const DonutChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 120 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={55}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonutChart;
