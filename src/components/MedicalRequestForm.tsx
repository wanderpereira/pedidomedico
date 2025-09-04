
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiSave, FiX } from 'react-icons/fi';
import { FormData } from '@/types';

interface MedicalRequestFormProps {
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
  initialData?: FormData;
}

export default function MedicalRequestForm({ onSubmit, onCancel, initialData }: MedicalRequestFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FormData>({
    defaultValues: initialData
  });

  const onFormSubmit = (data: FormData) => {
    onSubmit(data);
    if (!initialData) {
      reset();
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData ? 'Editar Pedido Médico' : 'Novo Pedido Médico'}
      </h2>
      
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome do Beneficiário *
            </label>
            <input
              type="text"
              {...register('beneficiaryName', { required: 'Nome do beneficiário é obrigatório' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite o nome completo"
            />
            {errors.beneficiaryName && (
              <p className="text-red-500 text-sm mt-1">{errors.beneficiaryName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Beneficiário *
            </label>
            <select
              {...register('beneficiaryType', { required: 'Tipo de beneficiário é obrigatório' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Selecione...</option>
              <option value="local">Local</option>
              <option value="intercambio">Intercâmbio</option>
            </select>
            {errors.beneficiaryType && (
              <p className="text-red-500 text-sm mt-1">{errors.beneficiaryType.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Número da Carteirinha *
            </label>
            <input
              type="text"
              {...register('cardNumber', { required: 'Número da carteirinha é obrigatório' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite o número da carteirinha"
            />
            {errors.cardNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.cardNumber.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Setor de Atendimento *
            </label>
            <input
              type="text"
              {...register('serviceArea', { required: 'Setor de atendimento é obrigatório' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Cardiologia, Pediatria"
            />
            {errors.serviceArea && (
              <p className="text-red-500 text-sm mt-1">{errors.serviceArea.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Requisição *
          </label>
          <textarea
            {...register('request', { required: 'Requisição é obrigatória' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="Descreva a requisição médica"
          />
          {errors.request && (
            <p className="text-red-500 text-sm mt-1">{errors.request.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Procedimento *
          </label>
          <input
            type="text"
            {...register('procedure', { required: 'Procedimento é obrigatório' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Digite o procedimento solicitado"
          />
          {errors.procedure && (
            <p className="text-red-500 text-sm mt-1">{errors.procedure.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data de Retorno *
            </label>
            <input
              type="date"
              {...register('returnDate', { required: 'Data de retorno é obrigatória' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.returnDate && (
              <p className="text-red-500 text-sm mt-1">{errors.returnDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Responsável *
            </label>
            <input
              type="text"
              {...register('responsible', { required: 'Responsável é obrigatório' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nome do responsável"
            />
            {errors.responsible && (
              <p className="text-red-500 text-sm mt-1">{errors.responsible.message}</p>
            )}
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <FiSave />
            {initialData ? 'Atualizar' : 'Salvar'}
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
          >
            <FiX />
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

