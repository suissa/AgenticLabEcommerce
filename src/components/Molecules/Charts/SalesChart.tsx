import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const dailyData = [
  { day: 'Dom', sales: 15420 },
  { day: 'Seg', sales: 23150 },
  { day: 'Ter', sales: 28900 },
  { day: 'Qua', sales: 45620 },
  { day: 'Qui', sales: 38750 },
  { day: 'Sex', sales: 52300 },
  { day: 'Sáb', sales: 31280 },
];

interface SalesChartProps {
  type: 'daily' | 'monthly';
}

export function SalesChart({ type }: SalesChartProps) {
  const data = type === 'daily' ? dailyData : [];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--pharma-pink))" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="hsl(var(--pharma-pink))" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="day" 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
            tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
            formatter={(value: number) => [`R$ ${value.toLocaleString()}`, 'Vendas']}
          />
          <Area 
            type="monotone" 
            dataKey="sales" 
            stroke="hsl(var(--pharma-pink))" 
            fillOpacity={1} 
            fill="url(#salesGradient)" 
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}