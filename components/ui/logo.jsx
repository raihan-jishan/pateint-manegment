import { HeartHandshake } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2 mb-12">
      <div className="bg-white/10 p-1.5 rounded-lg">
       <HeartHandshake className="h-6 w-6"/>
      </div>
      <span className="text-xl font-bold">CarePulse</span>
    </div>
  );
}

export default Logo;