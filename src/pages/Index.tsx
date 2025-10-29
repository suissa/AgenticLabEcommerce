import { useLocation } from "react-router-dom";
import { PharmaLayout } from "@/components/PharmaLayout";
import { Dashboard } from "@/components/Dashboard";
import { VoiceCloning } from "@/components/Organisms/VoiceCloning";
import { Responses } from "@/components/Organisms/Responses";
import { Attendants } from "@/components/Organisms/Attendants";
import { Sentiments } from "@/components/Organisms/Sentiments";

const Index = () => {
  const location = useLocation();
  
  const renderContent = () => {
    return <Dashboard />;
  };

  return (
    <PharmaLayout>
      {renderContent()}
    </PharmaLayout>
  );
};

export default Index;
