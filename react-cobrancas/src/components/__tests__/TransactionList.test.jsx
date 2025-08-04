import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import TransactionList from '../transactions/TransactionList'

describe('TransactionList', () => {
  const mockTransactions = [
    { id: 1, description: 'Salário', amount: 5000, type: 'receita', category: 'Salário', date: '2024-01-15' },
    { id: 2, description: 'Supermercado', amount: -250, type: 'despesa', category: 'Alimentação', date: '2024-01-14' },
    { id: 3, description: 'Freelance', amount: 800, type: 'receita', category: 'Freelance', date: '2024-01-13' },
  ]
  const mockOnEdit = vi.fn()
  const mockOnDelete = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renderiza lista de transações', () => {
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getByText('Salário')).toBeInTheDocument()
    expect(screen.getByText('Supermercado')).toBeInTheDocument()
    expect(screen.getByText('Freelance')).toBeInTheDocument()
  })

  it('filtra transações por busca', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const searchInput = screen.getByPlaceholderText('Buscar transações...')
    await user.type(searchInput, 'Salário')
    expect(screen.getByText('Salário')).toBeInTheDocument()
    expect(screen.queryByText('Supermercado')).not.toBeInTheDocument()
  })

  it('filtra por tipo de transação', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const typeSelect = screen.getByDisplayValue('Todos')
    await user.selectOptions(typeSelect, 'receita')
    expect(screen.getByText('Salário')).toBeInTheDocument()
    expect(screen.getByText('Freelance')).toBeInTheDocument()
    expect(screen.queryByText('Supermercado')).not.toBeInTheDocument()
  })

  it('filtra por categoria', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const categorySelect = screen.getByDisplayValue('Todas')
    await user.selectOptions(categorySelect, 'Alimentação')
    expect(screen.getByText('Supermercado')).toBeInTheDocument()
    expect(screen.queryByText('Salário')).not.toBeInTheDocument()
  })

  it('ordena transações por data', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const sortSelect = screen.getByDisplayValue('Data')
    await user.selectOptions(sortSelect, 'valor')
    // Verificar se a ordenação foi aplicada
    expect(screen.getByText('R$ 5.000,00')).toBeInTheDocument()
  })

  it('chama onEdit quando botão editar é clicado', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const editButtons = screen.getAllByText('Editar')
    await user.click(editButtons[0])
    expect(mockOnEdit).toHaveBeenCalledWith(mockTransactions[0])
  })

  it('chama onDelete quando botão deletar é clicado', async () => {
    const user = userEvent.setup()
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    const deleteButtons = screen.getAllByText('Deletar')
    await user.click(deleteButtons[0])
    expect(mockOnDelete).toHaveBeenCalledWith(mockTransactions[0].id)
  })

  it('formata valores monetários corretamente', () => {
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getByText('R$ 5.000,00')).toBeInTheDocument()
    expect(screen.getByText('-R$ 250,00')).toBeInTheDocument()
  })

  it('formata datas corretamente', () => {
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getByText('15/01/2024')).toBeInTheDocument()
    expect(screen.getByText('14/01/2024')).toBeInTheDocument()
  })

  it('exibe badges de tipo corretamente', () => {
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getAllByText('Receita')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Despesa')[0]).toBeInTheDocument()
  })

  it('exibe badges de categoria corretamente', () => {
    render(<TransactionList transactions={mockTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getAllByText('Salário')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Alimentação')[0]).toBeInTheDocument()
  })

  it('implementa paginação corretamente', async () => {
    const manyTransactions = Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      description: `Transação ${i + 1}`,
      amount: 100,
      type: 'receita',
      category: 'Teste',
      date: '2024-01-15'
    }))
    
    render(<TransactionList transactions={manyTransactions} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    
    // Verificar se há botões de paginação
    expect(screen.getByText('Anterior')).toBeInTheDocument()
    expect(screen.getByText('Próximo')).toBeInTheDocument()
  })

  it('exibe mensagem quando não há transações', () => {
    render(<TransactionList transactions={[]} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    expect(screen.getByText('Nenhuma transação encontrada')).toBeInTheDocument()
  })
}) 