import { LimelightNav } from "@/components/ui/limelight-nav";
import { Home, TypeOutline, Play, Bot, MessageSquareMore, CaseSensitive, Headphones } from 'lucide-react';

const customNavItems = [
  { id: 'home', icon: <Home />, label: 'Home', onClick: () => console.log('Home Clicked!') },
  { id: 'bookmark', icon: <TypeOutline />, label: 'Bookmarks', onClick: () => console.log('Bookmark Clicked!') },
  { id: 'add', icon: <Headphones />, label: 'Add New', onClick: () => console.log('Add Clicked!') },
  { id: 'profile', icon: <Play />, label: 'Profile', onClick: () => console.log('Profile Clicked!') },
  { id: 'aichat', icon: <MessageSquareMore />, label: 'MessageSquare', onClick: () => console.log('AI Chat Clicked!') },
];

const Customized = () => {
  return <LimelightNav className="!bg-[#192433] absolute bottom-0 dark:bg-card/50 rounded-xl" items={customNavItems} />;
};

export { Customized };

const Default = () => {
  return <LimelightNav />;
};

export { Default };