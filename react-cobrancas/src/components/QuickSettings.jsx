import { useState } from 'react'
import { 
  CurrencyDollarIcon, 
  BanknotesIcon, 
  ShieldExclamationIcon,
  Cog6ToothIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline'
import InlineEdit from './InlineEdit'

const QuickSettings = () => {
  const [financialData, setFinancialData] = useState({
    monthlyIncome: 5000,
    monthlyExpenses: 3000,
    emergencyFundGoal: 18000,
    savingsPercentage: 20,
    fixedExpenses: 2000,
    variableExpenses: 1000
  })

  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSave = (field, value) => {
    const numValue = parseFloat(value.replace(/[^\d,]/g, '').replace(',', '.')) || 0
    setFinancialData(prev => ({
      ...prev,
      [field]: numValue
    }))
  }

  const calculateEmergencyFund = () => {
    const months = Math.ceil(financialData.emergencyFundGoal / financialData.monthlyExpenses)
    return months
  }

  const calculateSavingsAmount = () => {
    return (financialData.monthlyIncome * financialData.savingsPercentage) / 100
  }

  const calculateDisposableIncome = () => {
    return financialData.monthlyIncome - financialData.monthlyExpenses
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Cog6ToothIcon className="h-5 w-5 mr-2 text-blue-600" />
            Configurações Rápidas
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Ajuste seus valores financeiros principais
          </p>
        </div>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          {showAdvanced ? 'Ocultar' : 'Avançado'}
        </button>
      </div>

      {/* Configurações Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Renda Mensal */}
        <div className="card">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <CurrencyDollarIcon className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">Renda Mensal</h3>
              <p className="text-xs text-gray-500">Salário + outras receitas</p>
            </div>
          </div>
          <InlineEdit
            value={financialData.monthlyIncome}
            onSave={(value) => handleSave('monthlyIncome', value)}
            type="number"
            placeholder="Digite sua renda mensal"
            className="text-lg font-semibold text-gray-900"
          />
        </div>

        {/* Despesas Mensais */}
        <div className="card">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <BanknotesIcon className="h-5 w-5 text-red-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">Despesas Mensais</h3>
              <p className="text-xs text-gray-500">Total de gastos mensais</p>
            </div>
          </div>
          <InlineEdit
            value={financialData.monthlyExpenses}
            onSave={(value) => handleSave('monthlyExpenses', value)}
            type="number"
            placeholder="Digite suas despesas"
            className="text-lg font-semibold text-gray-900"
          />
        </div>

        {/* Fundo de Emergência */}
        <div className="card">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ShieldExclamationIcon className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-900">Fundo de Emergência</h3>
              <p className="text-xs text-gray-500">Meta de reserva</p>
            </div>
          </div>
          <InlineEdit
            value={financialData.emergencyFundGoal}
            onSave={(value) => handleSave('emergencyFundGoal', value)}
            type="number"
            placeholder="Digite a meta"
            className="text-lg font-semibold text-gray-900"
          />
          <p className="text-xs text-gray-500 mt-1">
            {calculateEmergencyFund()} meses de despesas
          </p>
        </div>
      </div>

      {/* Configurações Avançadas */}
      {showAdvanced && (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900 border-b pb-2">
            Configurações Avançadas
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Percentual de Poupança */}
            <div className="card">
              <h4 className="text-sm font-medium text-gray-900 mb-2">% de Poupança</h4>
              <InlineEdit
                value={financialData.savingsPercentage}
                onSave={(value) => handleSave('savingsPercentage', value)}
                type="number"
                placeholder="%"
                className="text-lg font-semibold text-blue-600"
                currency={false}
              />
              <p className="text-xs text-gray-500 mt-1">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(calculateSavingsAmount())} por mês
              </p>
            </div>

            {/* Despesas Fixas */}
            <div className="card">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Despesas Fixas</h4>
              <InlineEdit
                value={financialData.fixedExpenses}
                onSave={(value) => handleSave('fixedExpenses', value)}
                type="number"
                placeholder="Valor fixo"
                className="text-lg font-semibold text-gray-900"
              />
            </div>

            {/* Despesas Variáveis */}
            <div className="card">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Despesas Variáveis</h4>
              <InlineEdit
                value={financialData.variableExpenses}
                onSave={(value) => handleSave('variableExpenses', value)}
                type="number"
                placeholder="Valor variável"
                className="text-lg font-semibold text-gray-900"
              />
            </div>

            {/* Renda Disponível */}
            <div className="card">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Renda Disponível</h4>
              <div className="text-lg font-semibold text-green-600">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(calculateDisposableIncome())}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Após despesas
              </p>
            </div>
          </div>

          {/* Resumo Financeiro */}
          <div className="card">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Resumo Financeiro</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(calculateDisposableIncome())}
                </div>
                <div className="text-sm text-gray-600">Renda Disponível</div>
              </div>
              
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(calculateSavingsAmount())}
                </div>
                <div className="text-sm text-gray-600">Poupança Mensal</div>
              </div>
              
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {calculateEmergencyFund()}
                </div>
                <div className="text-sm text-gray-600">Meses de Reserva</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default QuickSettings 