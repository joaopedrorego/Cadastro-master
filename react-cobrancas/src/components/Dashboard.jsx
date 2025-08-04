import { 
  ChartBarIcon, 
  CurrencyDollarIcon, 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  UsersIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { 
  useTransactionSummary, 
  useCategories, 
  useGoalStats,
  useChartData,
  useCategoryChartData,
  useTimelineData
} from '../hooks/useQuery'
import FinancialChart from './charts/FinancialChart'
import AdvancedCharts from './charts/AdvancedCharts'
import QuickSettings from './QuickSettings'
import QuickEditCard from './QuickEditCard'

const Dashboard = () => {
  const { data: summary, isLoading: summaryLoading } = useTransactionSummary()
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories()
  const { data: goalStats, isLoading: goalStatsLoading } = useGoalStats()
  
  // Dados para gráficos
  const { data: chartData, isLoading: chartDataLoading } = useChartData('6months')
  const { data: categoryChartData, isLoading: categoryChartLoading } = useCategoryChartData('current')
  const { data: timelineData, isLoading: timelineLoading } = useTimelineData(6)

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0)
  }

  const stats = [
    {
      title: 'Total de Receitas',
      value: formatCurrency(summary?.receitas?.total),
      change: '+4.2%',
      changeType: 'positive',
      icon: ArrowTrendingUpIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total de Despesas',
      value: formatCurrency(summary?.despesas?.total),
      change: '+2.1%',
      changeType: 'negative',
      icon: ArrowTrendingDownIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Saldo Líquido',
      value: formatCurrency(summary?.saldoLiquido),
      change: summary?.saldoLiquido >= 0 ? '+8.3%' : '-3.2%',
      changeType: summary?.saldoLiquido >= 0 ? 'positive' : 'negative',
      icon: CurrencyDollarIcon,
      color: summary?.saldoLiquido >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: summary?.saldoLiquido >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
    {
      title: 'Categorias Ativas',
      value: categoriesData?.total || 0,
      change: '+2',
      changeType: 'positive',
      icon: UsersIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ]

  if (summaryLoading || categoriesLoading || goalStatsLoading || chartDataLoading || categoryChartLoading || timelineLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="card animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-24 mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Financeiro
          </h1>
          <p className="text-gray-600 mt-1">
            Visão geral das suas finanças e insights importantes
          </p>
        </div>
        <button className="btn-primary flex items-center justify-center sm:w-auto w-full">
          <Cog6ToothIcon className="h-4 w-4 mr-2" />
          Configurações Rápidas
        </button>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  stat.changeType === 'positive' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-600 ml-2">vs mês anterior</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Gráficos Principais */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
        <FinancialChart
          data={chartData || [
            { name: 'Jan', receitas: 4500, despesas: 3200, saldo: 1300 },
            { name: 'Fev', receitas: 5200, despesas: 3800, saldo: 1400 },
            { name: 'Mar', receitas: 4800, despesas: 3500, saldo: 1300 },
            { name: 'Abr', receitas: 5500, despesas: 4200, saldo: 1300 },
            { name: 'Mai', receitas: 5100, despesas: 3900, saldo: 1200 },
            { name: 'Jun', receitas: 5800, despesas: 4400, saldo: 1400 },
          ]}
          type="line"
          title="Evolução Financeira (Últimos 6 meses)"
          height={300}
        />
        <FinancialChart
          data={categoryChartData || [
            { name: 'Moradia', value: 2500 },
            { name: 'Alimentação', value: 1800 },
            { name: 'Transporte', value: 1200 },
            { name: 'Lazer', value: 800 },
            { name: 'Saúde', value: 600 },
          ]}
          type="pie"
          title="Distribuição por Categoria"
          height={300}
        />
      </div>

      {/* Gráficos Avançados */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
        <AdvancedCharts
          data={timelineData || [
            { name: 'Jan', receitas: 4500, despesas: 3200, saldo: 1300 },
            { name: 'Fev', receitas: 5200, despesas: 3800, saldo: 1400 },
            { name: 'Mar', receitas: 4800, despesas: 3500, saldo: 1300 },
            { name: 'Abr', receitas: 5500, despesas: 4200, saldo: 1300 },
            { name: 'Mai', receitas: 5100, despesas: 3900, saldo: 1200 },
            { name: 'Jun', receitas: 5800, despesas: 4400, saldo: 1400 },
          ]}
          type="composed"
          title="Receitas vs Despesas (Composto)"
          height={300}
        />
        <AdvancedCharts
          data={categoryChartData || [
            { name: 'Moradia', value: 2500 },
            { name: 'Alimentação', value: 1800 },
            { name: 'Transporte', value: 1200 },
            { name: 'Lazer', value: 800 },
            { name: 'Saúde', value: 600 },
          ]}
          type="donut"
          title="Distribuição por Categoria (Donut)"
          height={300}
        />
      </div>

      {/* Gráficos Especializados */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
        <AdvancedCharts
          data={chartData || [
            { receitas: 4500, despesas: 3200 },
            { receitas: 5200, despesas: 3800 },
            { receitas: 4800, despesas: 3500 },
            { receitas: 5500, despesas: 4200 },
            { receitas: 5100, despesas: 3900 },
            { receitas: 5800, despesas: 4400 },
          ]}
          type="scatter"
          title="Correlação Receitas vs Despesas"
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

      {/* Configurações Rápidas */}
      <QuickSettings />

      {/* Edição Rápida de Valores */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Edição Rápida de Valores
          </h2>
          <p className="text-sm text-gray-600">
            Clique nos valores para editar rapidamente suas informações financeiras
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <QuickEditCard
            title="Renda Mensal"
            value={5000}
            onSave={(value) => console.log('Nova renda:', value)}
            type="income"
            subtitle="Salário + outras receitas"
          />
          <QuickEditCard
            title="Despesas Mensais"
            value={3000}
            onSave={(value) => console.log('Novas despesas:', value)}
            type="expense"
            subtitle="Total de gastos mensais"
          />
          <QuickEditCard
            title="Meta de Poupança"
            value={1000}
            onSave={(value) => console.log('Nova meta:', value)}
            type="savings"
            subtitle="Valor a economizar por mês"
          />
        </div>
      </div>

      {/* Insights e Metas */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Insights Financeiros
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-800">Saldo Positivo</p>
                <p className="text-xs text-green-600">Você está gastando menos do que ganha</p>
              </div>
              <div className="text-green-600">
                <ArrowTrendingUpIcon className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-yellow-800">Categoria Crítica</p>
                <p className="text-xs text-yellow-600">Moradia representa 35% dos gastos</p>
              </div>
              <div className="text-yellow-600">
                <ChartBarIcon className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-blue-800">Meta de Economia</p>
                <p className="text-xs text-blue-600">Você economizou 15% este mês</p>
              </div>
              <div className="text-blue-600">
                <CurrencyDollarIcon className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Metas Financeiras
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Fundo de Emergência</span>
                <span className="text-sm text-gray-500">75%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Viagem de Férias</span>
                <span className="text-sm text-gray-500">45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Investimentos</span>
                <span className="text-sm text-gray-500">90%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard