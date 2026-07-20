import React from 'react';
import * as Icons from 'lucide-react';
import { Service } from '../types';
import { motion } from 'motion/react';

// Dynamic icon renderer
const LucideIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

interface ServiceCardProps {
  key?: string;
  service: Service;
  index: number;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, index, onSelect }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(service)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-zinc-950/40 border border-white/5 hover:border-white/10 p-6 md:p-8 transition-all hover:bg-zinc-900/20 shadow-xl"
    >
      {/* Dynamic background glow based on index */}
      <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full bg-gradient-to-br ${service.colorClass} opacity-5 blur-2xl group-hover:opacity-15 group-hover:scale-125 transition-all duration-500`} />

      {/* Modern glass shine line */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Icon & Badge row */}
      <div className="flex items-center justify-between mb-6">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${service.colorClass} bg-opacity-10 text-white flex items-center justify-center shadow-lg shadow-black/45`}>
          <LucideIcon name={service.iconName} className="w-5 h-5" />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-neutral-400 group-hover:text-white group-hover:border-white/10 transition-colors">
          {service.badge}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h4 className="font-display font-semibold text-xl text-white group-hover:text-cyan-400 transition-colors">
          {service.title}
        </h4>
        <p className="text-sm text-neutral-400 line-clamp-3 leading-relaxed">
          {service.shortDesc}
        </p>
      </div>

      {/* Metric/Result Anchor */}
      <div className="mt-8 pt-5 border-t border-white/5 flex items-baseline justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-neutral-500 block">
            Métrica Provada
          </span>
          <span className="text-xs font-medium text-neutral-300">
            {service.metricLabel}
          </span>
        </div>
        <span className="font-grotesk font-extrabold text-2xl bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-fuchsia-400 transition-colors">
          {service.metric}
        </span>
      </div>
    </motion.div>
  );
}
