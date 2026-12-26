'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { ArrowRight, Phone } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminLead, LeadStage } from '@/lib/admin-data';

const STAGE_META: { id: LeadStage; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
];

function LeadCard({
  lead,
  onMoveStage,
}: {
  lead: AdminLead;
  onMoveStage: (leadId: string, stage: LeadStage) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: lead.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`rounded-xl bg-[#0D111C] border border-white/10 p-3.5 space-y-2 cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-70 ring-1 ring-[#22D3EE]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-white leading-tight">{lead.name}</p>
        {lead.budgetBand && (
          <span className="font-mono text-[10px] rounded bg-[#22D3EE]/10 text-[#22D3EE] px-1.5 py-0.5 shrink-0">
            {lead.budgetBand}
          </span>
        )}
      </div>
      {lead.service && <p className="text-xs text-[#94A3B8] truncate">{lead.service}</p>}
      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#64748B]">
        <span className="inline-flex items-center gap-1 font-mono truncate">
          <Phone className="w-3 h-3" /> {lead.phone || 'No phone'}
        </span>
        <Link
          href={`/admin/clients/new?leadId=${lead.id}`}
          onPointerDown={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 text-[#22D3EE] hover:underline shrink-0"
        >
          Convert <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="pt-1.5 border-t border-white/6" onPointerDown={(e) => e.stopPropagation()}>
        <select
          aria-label={`Move ${lead.name} to stage`}
          value={lead.stage}
          onChange={(e) => onMoveStage(lead.id, e.target.value as LeadStage)}
          className="w-full h-7 rounded-lg bg-[#06080F] border border-white/10 px-2 text-[10px] font-mono uppercase text-[#CBD5E1] focus:border-[#22D3EE] focus:outline-none"
        >
          {STAGE_META.map((s) => (
            <option key={s.id} value={s.id}>
              Stage: {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function StageColumn({
  stage,
  label,
  leads,
  onMoveStage,
}: {
  stage: LeadStage;
  label: string;
  leads: AdminLead[];
  onMoveStage: (leadId: string, stage: LeadStage) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-2xl bg-[#0B0F1A] border p-3.5 min-h-[260px] flex flex-col gap-3 transition-colors ${
        isOver ? 'border-[#22D3EE]/60 bg-[#22D3EE]/[0.04]' : 'border-white/8'
      }`}
    >
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#E2E8F0]">{label}</span>
        <span className="font-mono text-xs text-[#64748B]">{leads.length}</span>
      </div>
      <div className="space-y-2.5">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onMoveStage={onMoveStage} />
        ))}
      </div>
    </div>
  );
}

export function LeadsKanban({ initialLeads }: { initialLeads: AdminLead[] }) {
  const [leads, setLeads] = useState<AdminLead[]>(initialLeads);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 5 } })
  );

  const moveLeadStage = async (leadId: string, targetStage: LeadStage) => {
    const current = leads.find((l) => l.id === leadId);
    if (!current || current.stage === targetStage) return;

    const prevStage = current.stage;
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, stage: targetStage } : l)));

    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: targetStage }),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success(`Moved to ${targetStage}`);
    } catch {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, stage: prevStage } : l)));
      toast.error('Could not update lead stage');
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    await moveLeadStage(String(active.id), String(over.id) as LeadStage);
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4">
        {STAGE_META.map((col) => (
          <StageColumn
            key={col.id}
            stage={col.id}
            label={col.label}
            leads={leads.filter((l) => l.stage === col.id)}
            onMoveStage={moveLeadStage}
          />
        ))}
      </div>
    </DndContext>
  );
}
