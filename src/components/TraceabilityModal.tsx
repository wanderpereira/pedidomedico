
'use client';

import { useState } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { TraceabilityRecord } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface TraceabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (record: TraceabilityRecord) => void;
}

interface TraceabilityFormData {
  attendant: string;
  serviceArea: string;
  observation: string;
}

export default function TraceabilityModal({ isOpen, onClose, onSave }: TraceabilityModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<TraceabilityFormData>();

  if (!isOpen) return null;

  const handleSave = (data: TraceabilityFormData) => {
    const newRecord: TraceabilityRecord = {
      id: uuidv4(),
      attendant: data.attendant,
      serviceArea: data.serviceArea,
      observation: data.observation,
      createdAt: new Date().toISOString(),
    };
    onSave(newRecord);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Registrar Rastreabilidade</h2>
          <button
            onClick={() => { reset(); onClose(); }}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleSave)} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Atendente/Auditor *
            </label>
            <input
              type="text"
              {...register("attendant", { required: "Nome do atendente/auditor é obrigatório" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nome do atendente ou auditor"
            />
            {errors.attendant && (
              <p className="text-red-500 text-sm mt-1">{errors.attendant.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Setor de Atendimento *
            </label>
            <input
              type="text"
              {...register("serviceArea", { required: "Setor de atendimento é obrigatório" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Triagem, Faturamento"
            />
            {errors.serviceArea && (
              <p className="text-red-500 text-sm mt-1">{errors.serviceArea.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Observação
            </label>
            <textarea
              {...register("observation")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Detalhes da ação realizada"
            />
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => { reset(); onClose(); }}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <FiSave />
              Salvar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


