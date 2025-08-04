import { useState } from 'react'
import { 
  Cog6ToothIcon,
  UserIcon,
  ShieldCheckIcon,
  BellIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

const Configuracoes = () => {
  const [activeSection, setActiveSection] = useState('perfil')
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
    monthly: true,
    alerts: true
  })
  const [currency, setCurrency] = useState('BRL')
  const [language, setLanguage] = useState('pt-BR')
  const [theme, setTheme] = useState('light')

  const sections = [
    { 
      id: 'perfil', 
      title: 'Perfil', 
      description: 'Informações pessoais',
      icon: UserIcon 
    },
    { 
      id: 'notificacoes', 
      title: 'Notificações', 
      description: 'Preferências de alertas',
      icon: BellIcon 
    },
    { 
      id: 'preferencias', 
      title: 'Preferências', 
      description: 'Configurações gerais',
      icon: Cog6ToothIcon 
    },
    { 
      id: 'seguranca', 
      title: 'Segurança', 
      description: 'Senha e privacidade',
      icon: ShieldCheckIcon 
    },
    { 
      id: 'exportar', 
      title: 'Exportar Dados', 
      description: 'Backup e exportação',
      icon: ArrowDownTrayIcon 
    },
  ]

  const currencies = [
    { code: 'BRL', name: 'Real Brasileiro (R$)', symbol: 'R$' },
    { code: 'USD', name: 'Dólar Americano ($)', symbol: '$' },
    { code: 'EUR', name: 'Euro (€)', symbol: '€' },
    { code: 'GBP', name: 'Libra Esterlina (£)', symbol: '£' },
  ]

  const languages = [
    { code: 'pt-BR', name: 'Português (Brasil)' },
    { code: 'en-US', name: 'English (US)' },
    { code: 'es-ES', name: 'Español' },
  ]

  const themes = [
    { value: 'light', name: 'Claro' },
    { value: 'dark', name: 'Escuro' },
    { value: 'auto', name: 'Automático' },
  ]

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
    toast.success('Configuração atualizada!')
  }

  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency)
    toast.success('Moeda alterada para ' + currencies.find(c => c.code === newCurrency)?.name)
  }

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage)
    toast.success('Idioma alterado!')
  }

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme)
    toast.success('Tema alterado!')
  }

  const renderProfileSection = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações Pessoais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              defaultValue="João Silva"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              defaultValue="joao@exemplo.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telefone
            </label>
            <input
              type="tel"
              defaultValue="(11) 99999-9999"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data de Nascimento
            </label>
            <input
              type="date"
              defaultValue="1990-01-01"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="mt-6">
          <button className="btn-primary">
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  )

  const renderNotificationsSection = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferências de Notificação</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Notificações por Email</p>
              <p className="text-xs text-gray-500">Receba alertas importantes por email</p>
            </div>
            <button
              onClick={() => handleNotificationChange('email')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.email ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications.email ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Notificações Push</p>
              <p className="text-xs text-gray-500">Alertas no navegador</p>
            </div>
            <button
              onClick={() => handleNotificationChange('push')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.push ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications.push ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Relatório Semanal</p>
              <p className="text-xs text-gray-500">Resumo semanal das finanças</p>
            </div>
            <button
              onClick={() => handleNotificationChange('weekly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.weekly ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications.weekly ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Relatório Mensal</p>
              <p className="text-xs text-gray-500">Análise mensal detalhada</p>
            </div>
            <button
              onClick={() => handleNotificationChange('monthly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.monthly ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications.monthly ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Alertas de Orçamento</p>
              <p className="text-xs text-gray-500">Avisos quando ultrapassar limites</p>
            </div>
            <button
              onClick={() => handleNotificationChange('alerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.alerts ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                notifications.alerts ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPreferencesSection = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configurações Gerais</h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Moeda Principal
            </label>
            <select
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {currencies.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Idioma
            </label>
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tema
            </label>
            <select
              value={theme}
              onChange={(e) => handleThemeChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {themes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSecuritySection = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Segurança da Conta</h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Senha Atual
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nova Senha
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirmar Nova Senha
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div className="mt-6">
            <button className="btn-primary">
              Alterar Senha
            </button>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sessões Ativas</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Chrome - Windows</p>
              <p className="text-xs text-gray-500">Ativo agora • IP: 192.168.1.1</p>
            </div>
            <button className="text-red-600 hover:text-red-800 text-sm font-medium">
              Encerrar
            </button>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Safari - iPhone</p>
              <p className="text-xs text-gray-500">Ativo há 2 horas • IP: 192.168.1.2</p>
            </div>
            <button className="text-red-600 hover:text-red-800 text-sm font-medium">
              Encerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderExportSection = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Exportar Dados</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Exportar Todas as Transações</p>
              <p className="text-xs text-gray-500">CSV, Excel ou PDF</p>
            </div>
            <button className="btn-secondary">
              Exportar
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Backup Completo</p>
              <p className="text-xs text-gray-500">Todos os dados da conta</p>
            </div>
            <button className="btn-secondary">
              Fazer Backup
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Relatórios Personalizados</p>
              <p className="text-xs text-gray-500">Criar relatórios específicos</p>
            </div>
            <button className="btn-secondary">
              Criar
            </button>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Excluir Conta</h3>
        <p className="text-sm text-gray-600 mb-4">
          Esta ação é irreversível. Todos os seus dados serão permanentemente excluídos.
        </p>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200">
          Excluir Conta
        </button>
      </div>
    </div>
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'perfil':
        return renderProfileSection()
      case 'notificacoes':
        return renderNotificationsSection()
      case 'preferencias':
        return renderPreferencesSection()
      case 'seguranca':
        return renderSecuritySection()
      case 'exportar':
        return renderExportSection()
      default:
        return renderProfileSection()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Configurações
        </h1>
        <p className="text-gray-600 mt-1">
          Gerencie suas preferências e configurações da conta
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navegação Lateral */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div>{section.title}</div>
                      <div className="text-xs text-gray-500">{section.description}</div>
                    </div>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="lg:col-span-3">
          {renderSection()}
        </div>
      </div>
    </div>
  )
}

export default Configuracoes 