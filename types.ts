import React from 'react';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  active?: boolean;
}

export interface StatProps {
  value: string;
  label: string;
  subLabel?: string;
  highlight?: boolean;
}