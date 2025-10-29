import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { medicine: 'Dipirona', orders: 245 },
  { medicine: 'Paracetamol', orders: 189 },
  { medicine: 'Ibuprofeno', orders: 167 },
  { medicine: 'Amoxicilina', orders: 134 },
  { medicine: 'Omeprazol', orders: 98 },
  { medicine: 'Losartana', orders: 76 },
];

export function MedicineOrdersChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="medicine" 
            tick={{ fontSize: 12 }}
            stroke="hsl(var(--muted-foreground))"
            angle={-45}
            textAnchor="end"
            height={80}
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
            dataKey="orders" 
            fill="hsl(var(--pharma-pink))" 
            name="Pedidos" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}