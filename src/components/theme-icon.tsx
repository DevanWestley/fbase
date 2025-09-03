import type { FC } from 'react';
import { HeartPulse, Recycle, Building, Leaf } from 'lucide-react';
import type { Theme } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ThemeIconProps {
  theme: Theme;
  className?: string;
}

const ThemeIcon: FC<ThemeIconProps> = ({ theme, className }) => {
  const iconProps = {
    className: cn('h-5 w-5', className),
  };

  switch (theme) {
    case 'Kesehatan':
      return <HeartPulse {...iconProps} />;
    case 'Pengelolaan Sampah':
      return <Recycle {...iconProps} />;
    case 'Smart City':
      return <Building {...iconProps} />;
    case 'Transportasi Ramah Lingkungan':
      return <Leaf {...iconProps} />;
    default:
      return null;
  }
};

export default ThemeIcon;
