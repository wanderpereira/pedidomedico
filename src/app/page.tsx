
'use client';

import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { FiPlus, FiFileText } from 'react-icons/fi';
import { MedicalRequest, FormData, TraceabilityRecord } from '@/types';
import MedicalRequestForm from '@/components/MedicalRequestForm';
import MedicalRequestList from '@/components/MedicalRequestList';
import MedicalRequestModal from '@/components/MedicalRequestModal';
import TraceabilityModal from '@/components/TraceabilityModal';

export default function Home() {
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRequest, setEditingRequest] = useState<MedicalRequest | null>(null);
  const [viewingRequest, setViewingRequest] = useState<MedicalRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTraceabilityModalOpen, setIsTraceabilityModalOpen] = useState(false);
  const [selectedRequestForTraceability, setSelectedRequestForTraceability] = useState<MedicalRequest | null>(null);

  // Carregar dados do localStorage ao inicializar
  useEffect(() => {
    const savedRequests = localStorage.getItem('medicalRequests');
    if (savedRequests) {
      setRequests(JSON.parse(savedRequests));
    }
  }, []);

  // Salvar dados no localStorage sempre que a lista de pedidos mudar
  useEffect(() => {
    localStorage.setItem('medicalRequests', JSON.stringify(requests));
  }, [requests]);

  const handleSubmit = (data: FormData) => {
    if (editingRequest) {
      // Atualizar pedido existente
      setRequests(prev => prev.map(req => 
        req.id === editingRequest.id 
          ? { ...req, ...data }
          : req
      ));
      setEditingRequest(null);
    } else {
      // Criar novo pedido
      const newRequest: MedicalRequest = {
        id: uuidv4(),
        ...data,
        createdAt: new Date().toISOString(),
        status: 'pending',
        traceability: [],
      };
      setRequests(prev => [...prev, newRequest]);
    }
    setShowForm(false);
  };

  const handleEdit = (request: MedicalRequest) => {
    setEditingRequest(request);
    setShowForm(true);
  };

  const handleTraceability = (request: MedicalRequest) => {
    setSelectedRequestForTraceability(request);
    setIsTraceabilityModalOpen(true);
  };

  const handleSaveTraceabilityRecord = (record: TraceabilityRecord) => {
    if (selectedRequestForTraceability) {
      setRequests(prevRequests =>
        prevRequests.map(req =>
          req.id === selectedRequestForTraceability.id
            ? { ...req, traceability: [...(req.traceability || []), record] }
            : req
        )
      );
    }
    setIsTraceabilityModalOpen(false);
    setSelectedRequestForTraceability(null);
  };

  const handleView = (request: MedicalRequest) => {
    setViewingRequest(request);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingRequest(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setViewingRequest(null);
  };

  const handleNewRequest = () => {
    setEditingRequest(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-3">
              <FiFileText className="text-blue-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-900">
                Sistema de Controle de Pedidos Médicos
              </h1>
            </div>
            
            <button
              onClick={handleNewRequest}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <FiPlus />
              Novo Pedido
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {showForm ? (
            <MedicalRequestForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              initialData={editingRequest ? {
                beneficiaryName: editingRequest.beneficiaryName,
                beneficiaryType: editingRequest.beneficiaryType,
                cardNumber: editingRequest.cardNumber,
                request: editingRequest.request,
                procedure: editingRequest.procedure,
                returnDate: editingRequest.returnDate,
                responsible: editingRequest.responsible,
                serviceArea: editingRequest.serviceArea,
              } : undefined}
            />
          ) : (
            <MedicalRequestList
              requests={requests}
              onEdit={handleEdit}
              onView={handleView}
              onTraceability={handleTraceability}
            />
          )}
        </div>
      </main>

      <MedicalRequestModal
        request={viewingRequest}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <TraceabilityModal
        isOpen={isTraceabilityModalOpen}
        onClose={() => setIsTraceabilityModalOpen(false)}
        onSave={handleSaveTraceabilityRecord}
      />
    </div>
  );
}
