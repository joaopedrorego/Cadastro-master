import { saveAs } from 'file-saver'
import * as XLSX from 'xlsx'

// Função para exportar dados como CSV
export const exportToCSV = (data, filename = 'relatorio.csv') => {
  if (!data || data.length === 0) {
    throw new Error('Nenhum dado para exportar')
  }

  // Converter dados para formato CSV
  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]
        // Escapar vírgulas e aspas
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      }).join(',')
    )
  ].join('\n')

  // Criar blob e baixar
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  saveAs(blob, filename)
}

// Função para exportar dados como Excel
export const exportToExcel = (data, filename = 'relatorio.xlsx', sheetName = 'Relatório') => {
  if (!data || data.length === 0) {
    throw new Error('Nenhum dado para exportar')
  }

  // Criar workbook
  const workbook = XLSX.utils.book_new()
  const worksheet = XLSX.utils.json_to_sheet(data)

  // Adicionar worksheet ao workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)

  // Gerar arquivo e baixar
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  saveAs(blob, filename)
}

// Função para exportar relatório financeiro completo
export const exportFinancialReport = (transactions, categories, summary, period) => {
  const reportData = {
    transactions: transactions || [],
    categories: categories || [],
    summary: summary || {},
    period: period || 'Período atual',
    generatedAt: new Date().toISOString()
  }

  // Criar workbook com múltiplas abas
  const workbook = XLSX.utils.book_new()

  // Aba 1: Transações
  if (reportData.transactions.length > 0) {
    const transactionsSheet = XLSX.utils.json_to_sheet(reportData.transactions.map(t => ({
      Data: new Date(t.date).toLocaleDateString('pt-BR'),
      Descrição: t.description,
      Categoria: t.category,
      Tipo: t.type === 'receita' ? 'Receita' : 'Despesa',
      Valor: t.amount,
      Observações: t.notes || ''
    })))
    XLSX.utils.book_append_sheet(workbook, transactionsSheet, 'Transações')
  }

  // Aba 2: Categorias
  if (reportData.categories.length > 0) {
    const categoriesSheet = XLSX.utils.json_to_sheet(reportData.categories.map(c => ({
      Nome: c.name,
      Tipo: c.type === 'receita' ? 'Receita' : 'Despesa',
      Descrição: c.description || '',
      Cor: c.color || ''
    })))
    XLSX.utils.book_append_sheet(workbook, categoriesSheet, 'Categorias')
  }

  // Aba 3: Resumo
  const summarySheet = XLSX.utils.json_to_sheet([{
    'Período': reportData.period,
    'Total Receitas': reportData.summary.receitas?.total || 0,
    'Total Despesas': reportData.summary.despesas?.total || 0,
    'Saldo Líquido': reportData.summary.saldoLiquido || 0,
    'Gerado em': new Date(reportData.generatedAt).toLocaleString('pt-BR')
  }])
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Resumo')

  // Gerar arquivo
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
  const blob = new Blob([excelBuffer], { 
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
  })
  
  const filename = `relatorio-financeiro-${new Date().toISOString().split('T')[0]}.xlsx`
  saveAs(blob, filename)
}

// Função para exportar dados de gráficos
export const exportChartData = (chartData, chartType, filename) => {
  if (!chartData || chartData.length === 0) {
    throw new Error('Nenhum dado de gráfico para exportar')
  }

  const data = chartData.map(item => {
    if (chartType === 'pie') {
      return {
        Categoria: item.name,
        Valor: item.value,
        Percentual: `${((item.value / chartData.reduce((sum, d) => sum + d.value, 0)) * 100).toFixed(2)}%`
      }
    } else {
      return {
        Período: item.name,
        Receitas: item.receitas || 0,
        Despesas: item.despesas || 0,
        Saldo: item.saldo || 0
      }
    }
  })

  exportToExcel(data, filename || `grafico-${chartType}-${new Date().toISOString().split('T')[0]}.xlsx`)
}

// Função para gerar relatório PDF (simulado)
export const exportToPDF = (data, filename = 'relatorio.pdf') => {
  // Simulação de exportação PDF
  // Em produção, usar biblioteca como jsPDF ou react-pdf
  console.log('Exportando para PDF:', data)
  
  // Criar conteúdo HTML para PDF
  const htmlContent = `
    <html>
      <head>
        <title>Relatório Financeiro</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
          .header { text-align: center; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Relatório Financeiro</h1>
          <p>Gerado em: ${new Date().toLocaleString('pt-BR')}</p>
        </div>
        <table>
          <thead>
            <tr>
              ${Object.keys(data[0] || {}).map(key => `<th>${key}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${data.map(row => 
              `<tr>${Object.values(row).map(value => `<td>${value}</td>`).join('')}</tr>`
            ).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `

  // Simular download (em produção, usar jsPDF)
  const blob = new Blob([htmlContent], { type: 'text/html' })
  saveAs(blob, filename)
}

// Função para formatar dados para exportação
export const formatDataForExport = (transactions, format = 'excel') => {
  if (!transactions || transactions.length === 0) {
    throw new Error('Nenhuma transação para exportar')
  }

  const formattedData = transactions.map(transaction => ({
    Data: new Date(transaction.date).toLocaleDateString('pt-BR'),
    Descrição: transaction.description,
    Categoria: transaction.category,
    Tipo: transaction.type === 'receita' ? 'Receita' : 'Despesa',
    Valor: new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(transaction.amount)),
    Observações: transaction.notes || '',
    Recorrente: transaction.isRecurring ? 'Sim' : 'Não',
    Frequência: transaction.recurringFrequency || 'N/A'
  }))

  const filename = `transacoes-${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'csv'}`

  if (format === 'excel') {
    exportToExcel(formattedData, filename, 'Transações')
  } else {
    exportToCSV(formattedData, filename)
  }
} 