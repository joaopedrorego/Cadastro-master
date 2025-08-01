import { DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Users, FileText } from 'lucide-react'
import { useCobrancas } from '../hooks/useCobrancas'
import { useClientes } from '../hooks/useClientes'

const Dashboard = () => {
    const { estatisticas } = useCobrancas()
    const { clientes } = useClientes()

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value)
    }

    const calcularPercentualPagas = () => {
        if (estatisticas.totalCobrancas === 0) return 0
        return Math.round((estatisticas.cobrancasPagas / estatisticas.totalCobrancas) * 100)
    }

    const calcularPercentualPendentes = () => {
        if (estatisticas.totalCobrancas === 0) return 0
        return Math.round((estatisticas.cobrancasPendentes / estatisticas.totalCobrancas) * 100)
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Dashboard Financeiro</h2>
                <p className="dashboard-subtitle">Visão geral das suas cobranças e receitas</p>
            </div>

            {/* Cards de Saldo Principal */}
            <div className="saldo-cards">
                <div className="saldo-card saldo-disponivel-card">
                    <div className="card-header">
                        <div className="card-icon">
                            <DollarSign size={24} />
                        </div>
                        <h3>Saldo Disponível</h3>
                    </div>
                    <div className="card-content">
                        <span className="card-value">{formatCurrency(estatisticas.pagas)}</span>
                        <p className="card-description">
                            Total recebido de {estatisticas.cobrancasPagas} cobranças pagas
                        </p>
                    </div>
                </div>

                <div className="saldo-card saldo-pendente-card">
                    <div className="card-header">
                        <div className="card-icon">
                            <Clock size={24} />
                        </div>
                        <h3>Saldo Pendente</h3>
                    </div>
                    <div className="card-content">
                        <span className="card-value">{formatCurrency(estatisticas.pendentes)}</span>
                        <p className="card-description">
                            {estatisticas.cobrancasPendentes} cobranças aguardando pagamento
                        </p>
                    </div>
                </div>

                <div className="saldo-card saldo-total-card">
                    <div className="card-header">
                        <div className="card-icon">
                            <TrendingUp size={24} />
                        </div>
                        <h3>Total Geral</h3>
                    </div>
                    <div className="card-content">
                        <span className="card-value">{formatCurrency(estatisticas.total)}</span>
                        <p className="card-description">
                            Valor total de {estatisticas.totalCobrancas} cobranças
                        </p>
                    </div>
                </div>
            </div>

            {/* Estatísticas Detalhadas */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <CheckCircle size={20} className="stat-icon paid" />
                        <h3>Cobranças Pagas</h3>
                    </div>
                    <div className="stat-content">
                        <p className="stat-number paid">{estatisticas.cobrancasPagas}</p>
                        <p className="stat-percentage">{calcularPercentualPagas()}% do total</p>
                        <p className="stat-value">{formatCurrency(estatisticas.pagas)}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <AlertCircle size={20} className="stat-icon pending" />
                        <h3>Cobranças Pendentes</h3>
                    </div>
                    <div className="stat-content">
                        <p className="stat-number pending">{estatisticas.cobrancasPendentes}</p>
                        <p className="stat-percentage">{calcularPercentualPendentes()}% do total</p>
                        <p className="stat-value">{formatCurrency(estatisticas.pendentes)}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <Users size={20} className="stat-icon clients" />
                        <h3>Total de Clientes</h3>
                    </div>
                    <div className="stat-content">
                        <p className="stat-number">{clientes.length}</p>
                        <p className="stat-description">Clientes cadastrados</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <FileText size={20} className="stat-icon total" />
                        <h3>Total de Cobranças</h3>
                    </div>
                    <div className="stat-content">
                        <p className="stat-number">{estatisticas.totalCobrancas}</p>
                        <p className="stat-description">Cobranças criadas</p>
                    </div>
                </div>
            </div>

            {/* Resumo Financeiro */}
            <div className="resumo-financeiro">
                <h3>Resumo Financeiro</h3>
                <div className="resumo-grid">
                    <div className="resumo-item">
                        <label>Taxa de Recebimento</label>
                        <span className="resumo-valor positivo">{calcularPercentualPagas()}%</span>
                    </div>
                    <div className="resumo-item">
                        <label>Valor Médio por Cobrança</label>
                        <span className="resumo-valor">
                            {estatisticas.totalCobrancas > 0 
                                ? formatCurrency(estatisticas.total / estatisticas.totalCobrancas)
                                : formatCurrency(0)
                            }
                        </span>
                    </div>
                    <div className="resumo-item">
                        <label>Valor Médio Pago</label>
                        <span className="resumo-valor">
                            {estatisticas.cobrancasPagas > 0 
                                ? formatCurrency(estatisticas.pagas / estatisticas.cobrancasPagas)
                                : formatCurrency(0)
                            }
                        </span>
                    </div>
                    <div className="resumo-item">
                        <label>Valor Médio Pendente</label>
                        <span className="resumo-valor">
                            {estatisticas.cobrancasPendentes > 0 
                                ? formatCurrency(estatisticas.pendentes / estatisticas.cobrancasPendentes)
                                : formatCurrency(0)
                            }
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard 