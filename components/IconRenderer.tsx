import React from 'react';
import * as LucideIcons from 'lucide-react';

export const IconRenderer = ({ name, size = 24, className = "" }: { name: string, size?: number, className?: string }) => {
    const IconComponent = (LucideIcons as any)[name];

    if (!IconComponent) {
        return <LucideIcons.HelpCircle size={size} className={className} />;
    }

    return <IconComponent size={size} className={className} />;
};
