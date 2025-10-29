import { useState, useRef, useEffect } from "react";
import { Upload, Mic, Play, Pause, MicVocal, AudioWaveform, AudioLines } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Atoms/card";
import { Button } from "@/components/Atoms/button";
import { Checkbox } from "@/components/Atoms/checkbox";
import { useToast } from "@/hooks/use-toast";
import { getVoices, Voice } from "@/lib/elevenlabs";  

import { PharmaLayout } from "@/components/PharmaLayout";
export function VoiceCloning() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [isCloning, setIsCloning] = useState(false);
  const [clonedVoice, setClonedVoice] = useState<string | null>(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voices, setVoices] = useState<Voice[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const validTypes = ['audio/mp3', 'audio/wav', 'audio/m4a', 'audio/ogg', 'audio/webm'];
      if (validTypes.includes(file.type)) {
        setAudioFile(file);
      } else {
        toast({
          title: "Formato inválido",
          description: "Por favor, selecione um arquivo de áudio válido",
          variant: "destructive"
        });
      }
    }
  };

  const handleCloneVoice = async () => {
    if (!audioFile) {
      toast({
        title: "Nenhum arquivo selecionado",
        description: "Por favor, selecione um arquivo de áudio",
        variant: "destructive"
      });
      return;
    }

    setIsCloning(true);
    
    // Mock API call
    setTimeout(() => {
      setClonedVoice("Voz clonada");
      setIsCloning(false);
      toast({
        title: "Sucesso!",
        description: "Voz clonada com sucesso",
      });
    }, 2000);
  };

  return (
    <PharmaLayout>  
    <div className="space-y-6 max-w-7xl mx-auto">
      
    <div>
        <h1 className="text-3xl font-condensed font-black pharma-title flex items-center gap-2">
          <AudioLines className="h-6 w-6 text-primary" /> Clonagem de Voz
        </h1>
        <p className="text-muted-foreground">
          Faça upload de um arquivo de áudio para clonar a voz
        </p>
      </div>

      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-primary" />
            Upload de Áudio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground mb-2">
              {audioFile ? audioFile.name : "Clique para selecionar um arquivo de áudio"}
            </p>
            <p className="text-xs text-muted-foreground">
              Formatos aceitos: MP3, WAV, M4A, OGG, WEBM
            </p>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <Button 
            onClick={handleCloneVoice}
            disabled={!audioFile || isCloning}
            className="w-full"
          >
            {isCloning ? "Clonando..." : "Clonar"}
          </Button>

          {clonedVoice && (
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <span className="font-medium">{clonedVoice}</span>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="activate-voice"
                  checked={isVoiceActive}
                  onCheckedChange={(checked) => setIsVoiceActive(checked as boolean)}
                />
                <label htmlFor="activate-voice" className="text-sm font-medium">
                  ATIVAR
                </label>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-condensed font-black pharma-title flex items-center gap-2">
            <MicVocal className="h-6 w-6 text-primary" /> Vozes Disponíveis
          </h1>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Carregando vozes...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {voices.map((voice) => (
                <Card key={voice.voice_id} className="dashboard-card">
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">{voice.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {voice.description || "Sem descrição"}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Categoria: {voice.category}
                      </span>
                      <Button
                        size="sm"
                        variant={selectedVoice === voice.voice_id ? "default" : "outline"}
                        onClick={() => setSelectedVoice(voice.voice_id)}
                      >
                        {selectedVoice === voice.voice_id ? "Selecionada" : "Selecionar"}
                      </Button>
                    </div>
                    {voice.preview_url && (
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost">
                          <Play className="h-4 w-4" />
                        </Button>
                        <span className="text-xs text-muted-foreground">Preview</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      
    </div>
    </PharmaLayout>
  );
}