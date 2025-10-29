import { useState } from "react";
import { Heart, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Atoms/card";
import { Button } from "@/components/Atoms/button";
import { Textarea } from "@/components/Atoms/textarea";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useToast } from "@/hooks/use-toast";
import { PharmaLayout } from "@/components/PharmaLayout";

const sentimentData = [
  { name: 'Positivo', value: 65, color: 'hsl(var(--pharma-pink))' },
  { name: 'Neutro', value: 25, color: 'hsl(var(--pharma-gray))' },
  { name: 'Negativo', value: 10, color: 'hsl(var(--destructive))' },
];

export function Sentiments() {
  const [selectedSentiment, setSelectedSentiment] = useState<string | null>(null);
  const [responseText, setResponseText] = useState("");
  const { toast } = useToast();

  const handleSentimentClick = (sentiment: string) => {
    setSelectedSentiment(sentiment);
    setResponseText("");
  };

  const handleSaveResponse = () => {
    if (!selectedSentiment || !responseText.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Selecione um sentimento e digite uma resposta",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Resposta salva",
      description: `Resposta para sentimento ${selectedSentiment.toLowerCase()} foi salva`,
    });
    
    setResponseText("");
    setSelectedSentiment(null);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{`${payload[0].name}: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <PharmaLayout>  
    <div className="space-y-6 max-w-7xl mx-auto border-2 border-red-500 border-rounded-lg p-4">
      <div>
        <h1 className="text-3xl font-condensed font-black pharma-title">
          Sentimentos
        </h1>
        <p className="text-muted-foreground">
          Análise de sentimentos do dia de hoje e configuração de respostas
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Sentimentos */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              Sentimentos Recebidos Hoje
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    onClick={(data) => handleSentimentClick(data.name)}
                    className="cursor-pointer"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color}
                        stroke={selectedSentiment === entry.name ? "hsl(var(--primary))" : "none"}
                        strokeWidth={selectedSentiment === entry.name ? 3 : 0}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-center space-x-6 mt-4">
              {sentimentData.map((item) => (
                <div key={item.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
            
            <p className="text-center text-sm text-muted-foreground mt-4">
              Clique em um sentimento para configurar a resposta
            </p>
          </CardContent>
        </Card>

        {/* Configuração de Resposta */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>
              {selectedSentiment ? `Resposta para Sentimento ${selectedSentiment}` : 'Configurar Resposta'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedSentiment ? (
              <>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <p className="text-sm font-medium">
                    Sentimento selecionado: <span className="text-primary">{selectedSentiment}</span>
                  </p>
                </div>
                
                <Textarea
                  placeholder={`Digite como o sistema deve responder a sentimentos ${selectedSentiment.toLowerCase()}s...`}
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  rows={8}
                />
                
                <Button onClick={handleSaveResponse} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
              </>
            ) : (
              <div className="text-center py-8">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Selecione um sentimento no gráfico para configurar a resposta
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
    </PharmaLayout>
  );
}