import React from 'react';
import {
  BookOpen,
  Clapperboard,
  ClipboardCheck,
  ClipboardList,
  HandHeart,
  Network,
  Presentation,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { MissionIconKey } from '../data/missions';

interface MissionIconProps {
  iconKey: MissionIconKey;
  className?: string;
}

export function MissionIcon({ iconKey, className = 'w-6 h-6' }: MissionIconProps) {
  switch (iconKey) {
    case 'sop':
      return <ClipboardCheck className={className} strokeWidth={2.1} />;
    case 'guide':
      return <BookOpen className={className} strokeWidth={2.1} />;
    case 'program':
      return <HandHeart className={className} strokeWidth={2.1} />;
    case 'counseling':
      return <Users className={className} strokeWidth={2.1} />;
    case 'assessment':
      return <ClipboardList className={className} strokeWidth={2.1} />;
    case 'media':
      return <Clapperboard className={className} strokeWidth={2.1} />;
    case 'training':
      return <Presentation className={className} strokeWidth={2.1} />;
    case 'network':
      return <Network className={className} strokeWidth={2.1} />;
    case 'monitoring':
      return <TrendingUp className={className} strokeWidth={2.1} />;
    default:
      return <ClipboardCheck className={className} strokeWidth={2.1} />;
  }
}
