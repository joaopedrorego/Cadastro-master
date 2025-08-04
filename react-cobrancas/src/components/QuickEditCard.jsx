import { useState } from 'react'
import { 
  CurrencyDollarIcon, 
  BanknotesIcon, 
  PlusIcon,
  MinusIcon,
  PencilIcon
} from '@heroicons/react/24/outline'
import InlineEdit from './InlineEdit'

const QuickEditCard = ({ 
  title, 
  value, 
  onSave, 
  type = 'income', 
  icon: Icon = CurrencyDollarIcon,
  subtitle = '',
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const getTypeStyles = () => {
    switch (type) {
      case 'income':
        return {
          bgColor: 'bg-green-50',
          iconColor: 'text-green-600',
          valueColor: 'text-green-700',
          borderColor: 'border-green-200'
        }
      case 'expense':
        return {
          bgColor: 'bg-red-50',
          iconColor: 'text-red-600',
          valueColor: 'text-red-700',
          borderColor: 'border-red-200'
        }
      case 'savings':
        return {
          bgColor: 'bg-blue-50',
          iconColor: 'text-blue-600',
          valueColor: 'text-blue-700',
          borderColor: 'border-blue-200'
        }
      default:
        return {
          bgColor: 'bg-gray-50',
          iconColor: 'text-gray-600',
          valueColor: 'text-gray-700',
          borderColor: 'border-gray-200'
        }
    }
  }

  const styles = getTypeStyles()

  return (
    <div className={`card border-2 ${styles.borderColor} hover:shadow-lg transition-all duration-200 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className={`p-2 rounded-lg ${styles.bgColor}`}>
            <Icon className={`h-5 w-5 ${styles.iconColor}`} />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-gray-900">{title}</h3>
            {subtitle && (
              <p className="text-xs text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <PencilIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        <InlineEdit
          value={value}
          onSave={onSave}
          type="number"
          placeholder="Digite o valor"
          className={`text-lg font-semibold ${styles.valueColor}`}
        />

        {isExpanded && (
          <div className="pt-3 border-t border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Valor anterior:</span>
              <span className="font-medium text-gray-900">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                }).format(value * 0.9)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Variação:</span>
              <span className="font-medium text-green-600">+10%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Tendência:</span>
              <div className="flex items-center">
                <PlusIcon className="h-4 w-4 text-green-600 mr-1" />
                <span className="text-green-600 font-medium">Crescendo</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default QuickEditCard 