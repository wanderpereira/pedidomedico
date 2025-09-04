
import { FiX } from "react-icons/fi";

// Define the MedicalRequest type if not imported from elsewhere
export interface MedicalRequest {
  beneficiaryName: string;
  beneficiaryType: string;
  cardNumber: string;
  serviceArea: string;
  request: string;
  procedure: string;
  returnDate: string | Date;
  responsible: string;
  status: string;
  createdAt: string | Date;
  traceability?: {
    id: string | number;
    attendant: string;
    serviceArea: string;
    observation: string;
    createdAt: string | Date;
  }[];
}

interface MedicalRequestModalProps {
  request: MedicalRequest | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MedicalRequestModal({ request, isOpen, onClose }: MedicalRequestModalProps) {
  if (!isOpen || !request) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Pendente";
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return status;
    }
  };

  const getBeneficiaryTypeText = (type: string) => {
    switch (type) {
      case "local":
        return "Local";
      case "intercambio":
        return "Intercâmbio";
      default:
        return type;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Detalhes do Pedido Médico</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome do Beneficiário
              </label>
              <p className="text-gray-900 font-medium">{request.beneficiaryName}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Beneficiário
              </label>
              <p className="text-gray-900 font-medium">{getBeneficiaryTypeText(request.beneficiaryType)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número da Carteirinha
              </label>
              <p className="text-gray-900 font-medium">{request.cardNumber}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Setor de Atendimento
              </label>
              <p className="text-gray-900 font-medium">{request.serviceArea}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Requisição
            </label>
            <div className="bg-gray-50 p-3 rounded-md">
              <p className="text-gray-900">{request.request}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Procedimento
            </label>
            <p className="text-gray-900 font-medium">{request.procedure}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data de Retorno
              </label>
              <p className="text-gray-900 font-medium">
                {new Date(request.returnDate).toLocaleDateString("pt-BR")}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Responsável
              </label>
              <p className="text-gray-900 font-medium">{request.responsible}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(request.status)}`}>
                {getStatusText(request.status)}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data de Criação
              </label>
              <p className="text-gray-900 font-medium">
                {new Date(request.createdAt).toLocaleDateString("pt-BR")} às{" "}
                {new Date(request.createdAt).toLocaleTimeString("pt-BR")}
              </p>
            </div>
          </div>

          {request.traceability && request.traceability.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Histórico de Rastreabilidade</h3>
              <div className="space-y-4">
                {request.traceability.map((record, index) => (
                  <div key={record.id} className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <p className="text-sm text-gray-600">**Atendente/Auditor:** {record.attendant}</p>
                    <p className="text-sm text-gray-600">**Setor:** {record.serviceArea}</p>
                    <p className="text-sm text-gray-600">**Observação:** {record.observation}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Registrado em: {new Date(record.createdAt).toLocaleDateString("pt-BR")}
                      {" "}às{" "}
                      {new Date(record.createdAt).toLocaleTimeString("pt-BR")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

