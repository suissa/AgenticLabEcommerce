import { useState, useEffect } from "react";
import { Users, Plus, Minus, Send, Save, BookText, BookPlus, NotebookPen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Atoms/card";
import { Input } from "@/components/Atoms/input";
import { Button } from "@/components/Atoms/button";
import { Textarea } from "@/components/Atoms/textarea";
import { Badge } from "@/components/Atoms/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Atoms/select";
import { useToast } from "@/hooks/use-toast";
import { getVoices, Voice } from "@/lib/elevenlabs";
import { PharmaLayout } from "@/components/PharmaLayout";

interface Attendant {
  id: string;
  name: string;
  voiceId?: string;
}

export function Attendants() {
  const [attendantName, setAttendantName] = useState("");
  const [selectedVoice, setSelectedVoice] = useState("");
  const [message, setMessage] = useState("");
  const [attendantProfile, setAttendantProfile] = useState("");
  const [voices, setVoices] = useState<Voice[]>([]);
  const [loading, setLoading] = useState(true);
  const [attendants, setAttendants] = useState<Attendant[]>([
    { id: "1", name: "Maria Silva" },
    { id: "2", name: "João Santos" },
  ]);
  const { toast } = useToast();

  useEffect(() => {
    const loadVoices = async () => {
      try {
        setLoading(true);
        const voicesData = await getVoices();
        setVoices(voicesData);
      } catch (error) {
        toast({
          title: "Erro ao carregar vozes",
          description: "Não foi possível carregar as vozes da ElevenLabs",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    loadVoices();
  }, [toast]);

  const handleAddAttendant = () => {
    if (!attendantName.trim()) {
      toast({
        title: "Nome obrigatório",
        description: "Por favor, digite o nome do atendente",
        variant: "destructive"
      });
      return;
    }

    const newAttendant: Attendant = {
      id: Date.now().toString(),
      name: attendantName.trim(),
      voiceId: selectedVoice === "none" ? undefined : selectedVoice || undefined,
    };

    setAttendants([...attendants, newAttendant]);
    setAttendantName("");
    setSelectedVoice("none");
    
    toast({
      title: "Atendente adicionado",
      description: `${newAttendant.name} foi adicionado à lista`,
    });
  };

  const handleRemoveAttendant = (id: string) => {
    const attendantToRemove = attendants.find(a => a.id === id);
    setAttendants(attendants.filter(a => a.id !== id));
    
    if (attendantToRemove) {
      toast({
        title: "Atendente removido",
        description: `${attendantToRemove.name} foi removido da lista`,
      });
    }
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast({
        title: "Mensagem obrigatória",
        description: "Por favor, digite uma mensagem",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Mensagem enviada",
      description: "A mensagem foi enviada para todos os atendentes",
    });
    
    setMessage("");
  };

  const handleSaveProfile = () => {
    if (!attendantProfile.trim()) {
      toast({
        title: "Perfil obrigatório",
        description: "Por favor, descreva o perfil do atendente",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Perfil salvo",
      description: "O perfil do atendente foi salvo com sucesso",
    });
  };

  return (
    <PharmaLayout>  
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-condensed font-black pharma-title">
          Atendentes
        </h1>
        <p className="text-muted-foreground">
          Gerencie os atendentes e configure seus perfis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Adicionar/Remover Atendentes */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookPlus className="h-8 w-8 text-primary" />
              Adicionar Atendente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Input
                placeholder="Nome do atendente..."
                value={attendantName}
                onChange={(e) => setAttendantName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddAttendant()}
              />
              
              <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma voz (opcional)" />
                </SelectTrigger>
                <SelectContent>
                  {loading ? (
                    <SelectItem value="loading" disabled>
                      Carregando vozes...
                    </SelectItem>
                  ) : (
                    <>
                      <SelectItem value="none">Nenhuma voz</SelectItem>
                      {voices.map((voice) => (
                        <SelectItem key={voice.voice_id} value={voice.voice_id}>
                          {voice.name}
                        </SelectItem>
                      ))}
                    </>
                  )}
                </SelectContent>
              </Select>

            </div>


            <div className="space-y-4">
              <Textarea
                placeholder="Mensagem de saudação, deixe em branco caso deseje que a IA escolha por você..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
              />
              
            </div>
          </CardContent>
        </Card>

        {/* Lista de Atendentes */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookText className="h-8 w-8 text-primary" />
              Lista de Atendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendants.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  Nenhum atendente cadastrado
                </p>
              ) : (
                attendants.map((attendant) => (
                  <div key={attendant.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex flex-col">
                      <span className="font-medium">{attendant.name}</span>
                      {attendant.voiceId && (
                        <span className="text-xs text-muted-foreground">
                          Voz: {voices.find(v => v.voice_id === attendant.voiceId)?.name || 'Voz não encontrada'}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="destructive"
                      className=" hover:scale-105 transition-all duration-400"
                      onClick={() => handleRemoveAttendant(attendant.id)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Perfil do Atendente */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <NotebookPen className="h-8 w-8 text-primary" />
            Perfil do Atendente
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Exemplo: O atendente deve ser cordial, prestativo e paciente. Deve ter conhecimento em produtos farmacêuticos e ser capaz de orientar clientes sobre medicamentos de venda livre. Em caso de dúvidas sobre prescrições, deve sempre orientar o cliente a procurar um farmacêutico ou médico. Deve manter um tom profissional mas acolhedor, demonstrando empatia com as necessidades dos clientes."
            value={attendantProfile}
            onChange={(e) => setAttendantProfile(e.target.value)}
            rows={6}
          />
          
          <div className="flex flex-row gap-2 justify-end justify-between"> 
                <Button onClick={handleAddAttendant} className=" hover:scale-105 transition-all duration-400 w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar
                </Button>
                
                <Button 
                  variant="destructive" 
                  className="bg-gray-500 hover:bg-gray-700 hover:scale-105 transition-all duration-400 w-full"
                  onClick={() => {
                    if (attendants.length > 0) {
                      const lastAttendant = attendants[attendants.length - 1];
                      handleRemoveAttendant(lastAttendant.id);
                    }
                  }}
                  disabled={attendants.length === 0}
                >
                  <Minus className="h-4 w-4 mr-2" />
                  Remover
                </Button>
                  
                </div>
          {/* <Button onClick={handleSaveProfile}>
            <Save className="h-4 w-4 mr-2" />
            Salvar
          </Button> */}
        </CardContent>
      </Card>
    </div>
    </PharmaLayout>
  );
}