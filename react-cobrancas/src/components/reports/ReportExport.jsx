import { useState } from 'react'
import { 
  DocumentArrowDownIcon,
  TableCellsIcon,
  DocumentTextIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import { 
  exportFinancialReport, 
  exportChartData, 
  formatDataForExport,
  exportToPDF 
} from '../../utils/reportExport'
import toast from 'react-hot-toast'

const ReportExport = ({ 
  transactions = [], 
  categories = [], 
  summary = {}, 
  chartData = [],
  chartType = 'line'
}) => {
  const [isExporting, setIsExporting] = useState(false)
  const [exportFormat, setExportFormat] = useState('excel')

  const handleExport = async (type) => {
    setIsExporting(true)
    
    try {
      switch (type) {
        case 'financial-report':
          await exportFinancialReport(transactions, categories, summary, 'Período atual')
          toast.success('Relatório financeiro exportado com sucesso!')
          break
          
        case 'transactions':
          await formatDataForExport(transactions, exportFormat)
          toast.success('Transações exportadas com sucesso!')
          break
          
        case 'chart-data':
          await exportChartData(chartData, chartType)
          toast.success('Dados do gráfico exportados com sucesso!')
          break
          
        case 'pdf':
          await exportToPDF(transactions)
          toast.success('Relatório PDF gerado com sucesso!')
          break
          
        default:
          throw new Error('Tipo de exportação não suportado')
      }
    } catch (error) {
      console.error('Erro na exportação:', error)
      toast.error('Erro ao exportar relatório')
    } finally {
      setIsExporting(false)
    }
  }

  const exportOptions = [
    {
      id: 'financial-report',
      title: 'Relatório Financeiro Completo',
      description: 'Exporta transações, categorias e resumo em Excel',
      icon: DocumentArrowDownIcon,
      color: 'bg-blue-500',
      disabled: transactions.length === 0
    },
    {
      id: 'transactions',
      title: 'Apenas Transações',
      description: 'Exporta lista de transações',
      icon: TableCellsIcon,
      color: 'bg-green-500',
      disabled: transactions.length === 0
    },
    {
      id: 'chart-data',
      title: 'Dados dos Gráficos',
      description: 'Exporta dados dos gráficos para análise',
      icon: ChartBarIcon,
      color: 'bg-purple-500',
      disabled: chartData.length === 0
    },
    {
      id: 'pdf',
      title: 'Relatório PDF',
      description: 'Gera relatório em formato PDF',
      icon: DocumentTextIcon,
      color: 'bg-red-500',
      disabled: transactions.length === 0
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Exportar Relatórios
        </h2>
        <p className="text-gray-600 mt-1">
          Exporte seus dados financeiros em diferentes formatos
        </p>
      </div>

      {/* Formato de Exportação */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Formato de Exportação
        </h3>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="excel"
              checked={exportFormat === 'excel'}
              onChange={(e) => setExportFormat(e.target.value)}
              className="mr-2"
            />
            <span className="text-sm font-medium text-gray-700">Excel (.xlsx)</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="csv"
              checked={exportFormat === 'csv'}
              onChange={(e) => setExportFormat(e.target.value)}
              className="mr-2"
            />
            <span className="text-sm font-medium text-gray-700">CSV (.csv)</span>
          </label>
        </div>
      </div>

      {/* Opções de Exportação */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exportOptions.map((option) => {
          const Icon = option.icon
          return (
            <div
              key={option.id}
              className={`card ${option.disabled ? 'opacity-50' : 'hover:shadow-lg'} transition-all duration-200`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${option.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {option.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {option.description}
                  </p>
                  <button
                    onClick={() => handleExport(option.id)}
                    disabled={option.disabled || isExporting}
                    className="mt-3 btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isExporting ? 'Exportando...' : 'Exportar'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Estatísticas */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Estatísticas de Exportação
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {transactions.length}
            </div>
            <div className="text-sm text-gray-600">Transações</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {categories.length}
            </div>
            <div className="text-sm text-gray-600">Categorias</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {chartData.length}
            </div>
            <div className="text-sm text-gray-600">Pontos no Gráfico</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {new Date().toLocaleDateString('pt-BR')}
            </div>
            <div className="text-sm text-gray-600">Data Atual</div>
          </div>
        </div>
      </div>

      {/* Informações */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">
          💡 Dicas de Exportação
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• <strong>Excel:</strong> Melhor para análise detalhada e formatação</li>
          <li>• <strong>CSV:</strong> Ideal para importar em outros sistemas</li>
          <li>• <strong>PDF:</strong> Perfeito para compartilhar relatórios</li>
          <li>• Os arquivos são baixados automaticamente no seu dispositivo</li>
        </ul>
      </div>
    </div>
  )
}

export default ReportExport 