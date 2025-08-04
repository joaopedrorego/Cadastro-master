import { useState } from 'react'
import { 
  DocumentChartBarIcon,
  CalendarIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline'
import { 
  useTransactions, 
  useCategories, 
  useTransactionSummary,
  useChartData,
  useCategoryChartData
} from '../hooks/useQuery'
import FinancialChart from './charts/FinancialChart'
import AdvancedCharts from './charts/AdvancedCharts'
import ReportExport from './reports/ReportExport'

const Relatorios = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedReport, setSelectedReport] = useState('overview')

  const { data: transactions = [] } = useTransactions()
  const { data: categories = [] } = useCategories()
  const { data: summary = {} } = useTransactionSummary()
  const { data: chartData } = useChartData(selectedPeriod)
  const { data: categoryChartData } = useCategoryChartData(selectedPeriod)

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0)
  }

  const periods = [
    { value: 'week', label: 'Última Semana' },
    { value: 'month', label: 'Último Mês' },
    { value: 'quarter', label: 'Último Trimestre' },
    { value: 'year', label: 'Último Ano' },
  ]

  const reports = [
    { 
      id: 'overview', 
      title: 'Visão Geral', 
      description: 'Resumo completo das finanças',
      icon: DocumentChartBarIcon 
    },
    { 
      id: 'trends', 
      title: 'Tendências', 
      description: 'Análise de tendências temporais',
      icon: ChartBarIcon 
    },
    { 
      id: 'categories', 
      title: 'Por Categoria', 
      description: 'Análise detalhada por categoria',
      icon: DocumentTextIcon 
    },
    { 
      id: 'export', 
      title: 'Exportar', 
      description: 'Exportar relatórios em diferentes formatos',
      icon: ArrowDownTrayIcon 
    },
  ]

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Resumo Executivo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Receitas</h3>
          <div className="text-3xl font-bold text-green-600">
            {formatCurrency(summary.receitas?.total)}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {summary.receitas?.count || 0} transações
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Despesas</h3>
          <div className="text-3xl font-bold text-red-600">
            {formatCurrency(summary.despesas?.total)}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {summary.despesas?.count || 0} transações
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Saldo</h3>
          <div className={`text-3xl font-bold ${summary.saldoLiquido >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(summary.saldoLiquido)}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {summary.saldoLiquido >= 0 ? 'Positivo' : 'Negativo'}
          </p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FinancialChart
          data={chartData || []}
          type="line"
          title="Evolução Financeira"
          height={300}
        />
        <FinancialChart
          data={categoryChartData || []}
          type="pie"
          title="Distribuição por Categoria"
          height={300}
        />
      </div>
    </div>
  )

  const renderTrendsReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdvancedCharts
          data={chartData || []}
          type="composed"
          title="Receitas vs Despesas (Composto)"
          height={300}
        />
        <AdvancedCharts
          data={chartData || []}
          type="scatter"
          title="Correlação Receitas vs Despesas"
          height={300}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdvancedCharts
          data={categoryChartData || []}
          type="donut"
          title="Distribuição por Categoria (Donut)"
          height={300}
        />
        <AdvancedCharts
          data={[
            { categoria: 'Moradia', receitas: 0, despesas: 2500 },
            { categoria: 'Alimentação', receitas: 0, despesas: 1800 },
            { categoria: 'Transporte', receitas: 0, despesas: 1200 },
            { categoria: 'Lazer', receitas: 0, despesas: 800 },
            { categoria: 'Saúde', receitas: 0, despesas: 600 },
            { categoria: 'Salário', receitas: 5800, despesas: 0 },
            { categoria: 'Freelance', receitas: 1200, despesas: 0 },
          ]}
          type="radar"
          title="Análise por Categoria (Radar)"
          height={300}
        />
      </div>
    </div>
  )

  const renderCategoriesReport = () => (
    <div className="space-y-6">
      {/* Top Categorias */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categorias</h3>
        <div className="space-y-4">
          {categories.slice(0, 5).map((category, index) => (
            <div key={category.id} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: category.color }}></div>
                <span className="text-sm font-medium text-gray-900">{category.name}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {formatCurrency(category.total || 0)}
                </p>
                <p className="text-xs text-gray-500">
                  {category.count || 0} transações
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gráfico de Categorias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FinancialChart
          data={categoryChartData || []}
          type="bar"
          title="Gastos por Categoria"
          height={300}
        />
        <AdvancedCharts
          data={categoryChartData || []}
          type="stacked"
          title="Despesas Empilhadas por Categoria"
          height={300}
        />
      </div>
    </div>
  )

  const renderExportReport = () => (
    <ReportExport
      transactions={transactions}
      categories={categories}
      summary={summary}
      chartData={chartData}
      chartType="line"
    />
  )

  const renderReport = () => {
    switch (selectedReport) {
      case 'overview':
        return renderOverviewReport()
      case 'trends':
        return renderTrendsReport()
      case 'categories':
        return renderCategoriesReport()
      case 'export':
        return renderExportReport()
      default:
        return renderOverviewReport()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Relatórios Financeiros
        </h1>
        <p className="text-gray-600 mt-1">
          Análises detalhadas e insights sobre suas finanças
        </p>
      </div>

      {/* Controles */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Seletor de Período */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Período
          </label>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {periods.map((period) => (
              <option key={period.value} value={period.value}>
                {period.label}
              </option>
            ))}
          </select>
        </div>

        {/* Seletor de Relatório */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Relatório
          </label>
          <select
            value={selectedReport}
            onChange={(e) => setSelectedReport(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {reports.map((report) => (
              <option key={report.id} value={report.id}>
                {report.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navegação de Relatórios */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reports.map((report) => {
          const Icon = report.icon
          return (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedReport === report.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <Icon className={`h-8 w-8 mb-2 ${
                  selectedReport === report.id ? 'text-primary-600' : 'text-gray-400'
                }`} />
                <h3 className={`text-sm font-medium ${
                  selectedReport === report.id ? 'text-primary-900' : 'text-gray-900'
                }`}>
                  {report.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {report.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Conteúdo do Relatório */}
      <div className="card">
        {renderReport()}
      </div>
    </div>
  )
}

export default Relatorios 