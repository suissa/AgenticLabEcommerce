import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Segunda', positive: 85, negative: 15 },
  { name: 'Terça', positive: 92, negative: 8 },
  { name: 'Quarta', positive: 78, negative: 22 },
  { name: 'Quinta', positive: 95, negative: 5 },
  { name: 'Sexta', positive: 88, negative: 12 },
  { name: 'Sábado', positive: 91, negative: 9 },
  { name: 'Domingo', positive: 91, negative: 9 },
];

export function SentimentChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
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
          <Bar 
            dataKey="positive" 
            fill="hsl(var(--pharma-pink))" 
            name="Positivo %" 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            dataKey="negative" 
            fill="hsl(var(--pharma-gray))" 
            name="Negativo %" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}