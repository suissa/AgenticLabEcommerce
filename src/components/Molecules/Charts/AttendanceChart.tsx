import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'Dom', attendances: 45 },
  { day: 'Seg', attendances: 78 },
  { day: 'Ter', attendances: 92 },
  { day: 'Qua', attendances: 156 },
  { day: 'Qui', attendances: 134 },
  { day: 'Sex', attendances: 167 },
  { day: 'Sáb', attendances: 89 },
];

export function AttendanceChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="day" 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
          />
          <Line 
            type="monotone" 
            dataKey="attendances" 
            stroke="hsl(var(--pharma-pink))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--pharma-pink))', strokeWidth: 2, r: 6 }}
            activeDot={{ r: 8, fill: 'hsl(var(--pharma-pink))' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}