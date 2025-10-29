import { useState, useEffect } from "react";
import {
  Activity,
  Users,
  TrendingUp,
  Calendar,
  DollarSign,
  Heart,
  ShoppingCart,
  BarChart3,
  Headphones,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SentimentChart } from "@/components/charts/SentimentChart";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { MedicineOrdersChart } from "@/components/charts/MedicineOrdersChart";
import { ClientProfileChart } from "@/components/charts/ClientProfileChart";
import { SalesChart } from "@/components/charts/SalesChart";

const mockData = {
  totalClients: 1247,
  totalAttendances: 156,
  totalSales: 45620,
  averageSentiment: 0.75,
  monthlyOptions: [
    { value: "01", label: "Janeiro" },
    { value: "02", label: "Fevereiro" },
    { value: "03", label: "Março" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Maio" },
    { value: "06", label: "Junho" },
    { value: "07", label: "Julho" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Setembro" },
    { value: "10", label: "Outubro" },
    { value: "11", label: "Novembro" },
    { value: "12", label: "Dezembro" },
  ],
};

export function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState("06");
  const [isLoading, setIsLoading] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDataRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Actions */}
      <div 
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 scroll-animate"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div>
          <h1 className="text-3xl font-condensed font-black pharma-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Confira os insights de vendas do seu chatbot farmacêutico
          </p>
        </div>
        
        <div className="flex gap-3">
          <Input
            placeholder="Buscar cliente..."
            className="input-focus w-64"
          />
          <Button 
            onClick={handleDataRefresh}
            disabled={isLoading}
            className="button-focus"
          >
            {isLoading ? (
              <Activity className="h-4 w-4 animate-spin" />
            ) : (
              <Activity className="h-4 w-4" />
            )}
            Atualizar
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="dashboard-card animate-scroll-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground icon-hover" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">+436 novos clientes</div>
            <p className="text-xs text-muted-foreground">
              esse ano
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lucro Líquido</CardTitle>
            <Headphones className="h-4 w-4 text-muted-foreground icon-hover" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">R$3.400</div>
            <p className="text-xs text-muted-foreground">
              previsto esse mês
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas do Mês</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground icon-hover" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              R$ {mockData.totalSales.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +23% comparado ao mês anterior
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.3s" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfação Média</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground icon-hover" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {(mockData.averageSentiment * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Sentimento positivo dos clientes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Chart */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary icon-hover" />
              Sentimentos por Cliente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SentimentChart />
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.5s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary icon-hover" />
              Atendimentos (7 dias)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>

        {/* Medicine Orders Chart */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.6s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary icon-hover" />
              Pedidos por Remédio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MedicineOrdersChart />
          </CardContent>
        </Card>

        {/* Client Profile Chart */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.7s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary icon-hover" />
              Clientes por Perfil
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ClientProfileChart />
          </CardContent>
        </Card>
      </div>

      {/* Sales Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Sales */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.8s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary icon-hover" />
              Vendas Diárias (7 dias)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SalesChart type="daily" />
          </CardContent>
        </Card>

        {/* Monthly Sales */}
        <Card className="dashboard-card animate-scroll-in" style={{ animationDelay: "0.9s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary icon-hover" />
              Vendas Mensais
            </CardTitle>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-32 input-focus">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockData.monthlyOptions.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">
                R$ 127.543
              </div>
              <p className="text-sm text-muted-foreground">
                Total de vendas em {mockData.monthlyOptions.find(m => m.value === selectedMonth)?.label}
              </p>
              <div className="text-sm text-green-600">
                +18% comparado ao mês anterior
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}