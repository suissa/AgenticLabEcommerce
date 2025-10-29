import { useState } from "react";
import { MessageSquare, Mic, Image, Search, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Atoms/card";
import { Checkbox } from "@/components/Atoms/checkbox";
import { Input } from "@/components/Atoms/input";
import { Badge } from "@/components/Atoms/badge";
import { PharmaLayout } from "@/components/PharmaLayout";
import { Button } from "@/components/Atoms/button";

interface Client {
  id: string;
  name: string;
}

interface ResponseSettings {
  respondWithText: boolean;
  respondWithAudio: boolean;
  respondWithImage: boolean;
}

export function Responses() {
  const [textSettings, setTextSettings] = useState<ResponseSettings>({
    respondWithText: true,
    respondWithAudio: false,
    respondWithImage: false,
  });

  const [audioSettings, setAudioSettings] = useState<ResponseSettings>({
    respondWithText: true,
    respondWithAudio: false,
    respondWithImage: false,
  });

  const [imageSettings, setImageSettings] = useState<ResponseSettings>({
    respondWithText: true,
    respondWithAudio: false,
    respondWithImage: false,
  });

  const [searchTermText, setSearchTermText] = useState("");
  const [searchTermAudio, setSearchTermAudio] = useState("");
  const [searchTermImage, setSearchTermImage] = useState("");
  
  const [selectedClientsText, setSelectedClientsText] = useState<Client[]>([]);
  const [selectedClientsAudio, setSelectedClientsAudio] = useState<Client[]>([]);
  const [selectedClientsImage, setSelectedClientsImage] = useState<Client[]>([]);

  // Mock clients data
  const mockClients: Client[] = [
    { id: "1", name: "João Silva" },
    { id: "2", name: "Maria Santos" },
    { id: "3", name: "Pedro Lima" },
    { id: "4", name: "Ana Costa" },
    { id: "5", name: "Carlos Souza" },
  ];

  const searchClients = (term: string) => {
    if (!term.trim()) return [];
    return mockClients.filter(client => 
      client.name.toLowerCase().includes(term.toLowerCase())
    );
  };

  const addClient = (client: Client, type: 'text' | 'audio' | 'image') => {
    switch (type) {
      case 'text':
        if (!selectedClientsText.find(c => c.id === client.id)) {
          setSelectedClientsText([...selectedClientsText, client]);
        }
        setSearchTermText("");
        break;
      case 'audio':
        if (!selectedClientsAudio.find(c => c.id === client.id)) {
          setSelectedClientsAudio([...selectedClientsAudio, client]);
        }
        setSearchTermAudio("");
        break;
      case 'image':
        if (!selectedClientsImage.find(c => c.id === client.id)) {
          setSelectedClientsImage([...selectedClientsImage, client]);
        }
        setSearchTermImage("");
        break;
    }
  };

  const removeClient = (clientId: string, type: 'text' | 'audio' | 'image') => {
    switch (type) {
      case 'text':
        setSelectedClientsText(selectedClientsText.filter(c => c.id !== clientId));
        break;
      case 'audio':
        setSelectedClientsAudio(selectedClientsAudio.filter(c => c.id !== clientId));
        break;
      case 'image':
        setSelectedClientsImage(selectedClientsImage.filter(c => c.id !== clientId));
        break;
    }
  };

  const ClientSearch = ({ 
    searchTerm, 
    setSearchTerm, 
    selectedClients, 
    onAddClient, 
    onRemoveClient, 
    type 
  }: {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    selectedClients: Client[];
    onAddClient: (client: Client) => void;
    onRemoveClient: (clientId: string) => void;
    type: 'text' | 'audio' | 'image';
  }) => {
    const filteredClients = searchClients(searchTerm);

    return (
      <div className="space-y-4 max-w-7xl mx-auto">
        <h4 className="font-medium">Sempre responder com áudio para os seguintes clientes:</h4>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          
          {searchTerm && filteredClients.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-card border rounded-md shadow-lg z-10 max-h-48 overflow-y-auto">
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => onAddClient(client)}
                  className="w-full text-left px-3 py-2 hover:bg-muted transition-colors"
                >
                  {client.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedClients.length > 0 && (
          <div className="space-y-2">
            {selectedClients.map((client) => (
              <Badge key={client.id} variant="secondary" className="flex items-center justify-between w-fit gap-2">
                {client.name}
                <X 
                  className="h-3 w-3 cursor-pointer hover:text-destructive" 
                  onClick={() => onRemoveClient(client.id)}
                />
              </Badge>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <PharmaLayout>  
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-condensed font-black pharma-title">
          Respostas
        </h1>
        <p className="text-muted-foreground">
          Configure como o sistema deve responder diferentes tipos de recebimento
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recebimento em Texto */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Recebimento em Texto
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="text-respond-text"
                  checked={textSettings.respondWithText}
                  onCheckedChange={(checked) => 
                    setTextSettings({...textSettings, respondWithText: checked as boolean})
                  }
                />
                <label htmlFor="text-respond-text" className="text-sm">
                  Responder com texto
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="text-respond-audio"
                  checked={textSettings.respondWithAudio}
                  onCheckedChange={(checked) => 
                    setTextSettings({...textSettings, respondWithAudio: checked as boolean})
                  }
                />
                <label htmlFor="text-respond-audio" className="text-sm">
                  Responder com áudio
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="text-respond-image"
                  checked={textSettings.respondWithImage}
                  onCheckedChange={(checked) => 
                    setTextSettings({...textSettings, respondWithImage: checked as boolean})
                  }
                />
                <label htmlFor="text-respond-image" className="text-sm">
                  Responder com imagem
                </label>
              </div>
            </div>

            <ClientSearch 
              searchTerm={searchTermText}
              setSearchTerm={setSearchTermText}
              selectedClients={selectedClientsText}
              onAddClient={(client) => addClient(client, 'text')}
              onRemoveClient={(clientId) => removeClient(clientId, 'text')}
              type="text"
            />

            <Button className="w-full">
              Salvar
            </Button>
          </CardContent>
        </Card>

        {/* Recebimento em Áudio */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-primary" />
              Recebimento em Áudio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="audio-respond-text"
                  checked={audioSettings.respondWithText}
                  onCheckedChange={(checked) => 
                    setAudioSettings({...audioSettings, respondWithText: checked as boolean})
                  }
                />
                <label htmlFor="audio-respond-text" className="text-sm">
                  Responder com texto
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="audio-respond-audio"
                  checked={audioSettings.respondWithAudio}
                  onCheckedChange={(checked) => 
                    setAudioSettings({...audioSettings, respondWithAudio: checked as boolean})
                  }
                />
                <label htmlFor="audio-respond-audio" className="text-sm">
                  Responder com áudio
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="audio-respond-image"
                  checked={audioSettings.respondWithImage}
                  onCheckedChange={(checked) => 
                    setAudioSettings({...audioSettings, respondWithImage: checked as boolean})
                  }
                />
                <label htmlFor="audio-respond-image" className="text-sm">
                  Responder com imagem
                </label>
              </div>
            </div>

            <ClientSearch 
              searchTerm={searchTermAudio}
              setSearchTerm={setSearchTermAudio}
              selectedClients={selectedClientsAudio}
              onAddClient={(client) => addClient(client, 'audio')}
              onRemoveClient={(clientId) => removeClient(clientId, 'audio')}
              type="audio"
            />

            <Button className="w-full">
              Salvar
            </Button>
          </CardContent>
        </Card>

        {/* Recebimento em Imagem */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5 text-primary" />
              Recebimento em Imagem
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-text"
                  checked={imageSettings.respondWithText}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithText: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-text" className="text-sm">
                  Responder com texto
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-audio"
                  checked={imageSettings.respondWithAudio}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithAudio: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-audio" className="text-sm">
                  Responder com áudio
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-image"
                  checked={imageSettings.respondWithImage}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithImage: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-image" className="text-sm">
                  Responder com imagem
                </label>
              </div>
            </div>

            <ClientSearch 
              searchTerm={searchTermImage}
              setSearchTerm={setSearchTermImage}
              selectedClients={selectedClientsImage}
              onAddClient={(client) => addClient(client, 'image')}
              onRemoveClient={(clientId) => removeClient(clientId, 'image')}
              type="image"
            />

            <Button className="w-full">
              Salvar
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5 text-primary" />
                  Produtos Correlacionados
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-text"
                  checked={imageSettings.respondWithText}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithText: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-text" className="text-sm">
                  Responder com o produto mais caro
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-audio"
                  checked={imageSettings.respondWithAudio}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithAudio: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-audio" className="text-sm">
                  Responder com o produto mais parado
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-image"
                  checked={imageSettings.respondWithImage}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithImage: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-image" className="text-sm">
                  Responder com o produto de maior lucro líquido
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="image-respond-image"
                  checked={imageSettings.respondWithImage}
                  onCheckedChange={(checked) => 
                    setImageSettings({...imageSettings, respondWithImage: checked as boolean})
                  }
                />
                <label htmlFor="image-respond-image" className="text-sm">
                  Responder com o produto com maior correlação
                </label>
              </div>
            </div>

            <ClientSearch 
              searchTerm={searchTermImage}
              setSearchTerm={setSearchTermImage}
              selectedClients={selectedClientsImage}
              onAddClient={(client) => addClient(client, 'image')}
              onRemoveClient={(clientId) => removeClient(clientId, 'image')}
              type="image"
            />

            <Button className="w-full">
              Salvar
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
    </PharmaLayout>
  );
}