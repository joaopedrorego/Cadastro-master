# 💰 Sistema de Controle de Cobranças

## 🎯 Descrição

Sistema completo de gestão de cobranças com interface moderna, validações robustas e funcionalidades avançadas de controle financeiro.

## ✨ Funcionalidades Implementadas

### 🔐 **Validações Avançadas**
- ✅ **Validação de CPF**: Algoritmo completo com dígitos verificadores
- ✅ **Validação de Telefone**: Suporte para fixo e celular
- ✅ **Formatação Automática**: CPF e telefone formatados em tempo real
- ✅ **Verificação de Duplicatas**: CPF único por cliente
- ✅ **Feedback Visual**: Mensagens de erro e sucesso

### 💳 **Sistema de Pagamentos**
- ✅ **Confirmação de Pagamento**: Modal com detalhes completos
- ✅ **Dados do Pagamento**: Data, forma de pagamento, observações
- ✅ **Histórico Completo**: Registro de todas as transações
- ✅ **Status Dinâmico**: Atualização em tempo real

### 📊 **Dashboard Financeiro**
- ✅ **Saldos Dinâmicos**: Disponível, pendente e total
- ✅ **Atualização Automática**: A cada 2 segundos
- ✅ **Gráficos Interativos**: Evolução mensal e distribuição
- ✅ **Estatísticas Detalhadas**: Receita, recebido, pendente

### 📋 **Extrato Completo**
- ✅ **Registro de Transações**: Todas as entradas e saídas
- ✅ **Filtros Avançados**: Por status e período
- ✅ **Resumo Estatístico**: Totais e subtotais
- ✅ **Ordenação Temporal**: Mais recentes primeiro

### 🎨 **Interface Moderna**
- ✅ **Design Responsivo**: Mobile e desktop
- ✅ **Navegação Intuitiva**: Menu lateral com ícones
- ✅ **Notificações**: Feedback visual para ações
- ✅ **Animações**: Transições suaves

## 🚀 Como Usar

### **1. Cadastro de Clientes**
1. Clique em "Clientes" no menu lateral
2. Preencha nome, CPF e telefone
3. Validações automáticas em tempo real
4. Clique em "Cadastrar cliente"

### **2. Criação de Cobranças**
1. Clique em "Cobranças" no menu lateral
2. Preencha descrição e valor
3. Selecione o cliente
4. Clique em "Emitir cobrança"

### **3. Confirmação de Pagamentos**
1. Na lista de cobranças, clique em "Confirmar Pagamento"
2. Preencha data, forma de pagamento e observações
3. Clique em "Confirmar Pagamento"
4. Saldo atualizado automaticamente

### **4. Visualização de Dados**
- **Dashboard**: Visão geral dos ganhos
- **Extrato**: Histórico completo de transações
- **Detalhes**: Informações completas de cada cobrança

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Validações**: Algoritmos customizados
- **Armazenamento**: localStorage
- **Ícones**: Feather Icons
- **Design**: CSS Grid e Flexbox

## 📁 Estrutura do Projeto

```
Cadastro-master/
├── index.html              # Página principal
├── public/
│   └── style.css          # Estilos principais
├── src/
│   ├── app.js             # Arquivo principal
│   ├── controllers/       # Controladores
│   ├── models/           # Modelos de dados
│   ├── services/         # Serviços
│   ├── utils/            # Utilitários e validações
│   └── db/               # Banco de dados local
└── react-cobrancas/      # Versão React (separada)
```

## 🔧 Instalação e Execução

### **Sistema JavaScript (Principal)**
```bash
# Clone o repositório
git clone [URL_DO_REPOSITORIO]

# Abra o arquivo index.html no navegador
# Ou use um servidor local:
python -m http.server 8000
# Acesse: http://localhost:8000
```

### **Sistema React (Opcional)**
```bash
cd react-cobrancas
npm install
npm run dev
# Acesse: http://localhost:5173
```

## 📊 Funcionalidades Técnicas

### **Validação de CPF**
- Algoritmo completo com dígitos verificadores
- Verificação de CPFs inválidos (todos iguais)
- Formatação automática (000.000.000-00)

### **Validação de Telefone**
- Suporte para fixo (10 dígitos) e celular (11 dígitos)
- Formatação automática ((00) 00000-0000)
- Validação de DDD

### **Sistema de Pagamentos**
- Captura de data do pagamento
- Seleção de forma de pagamento
- Observações opcionais
- Histórico completo de transações

### **Dashboard Dinâmico**
- Cálculo automático de saldos
- Atualização em tempo real
- Gráficos simulados com CSS
- Estatísticas detalhadas

## 🎯 Benefícios

- **Controle Total**: Gestão completa de receitas
- **Dados Precisos**: Validações robustas
- **Interface Intuitiva**: Fácil de usar
- **Responsivo**: Funciona em qualquer dispositivo
- **Offline**: Funciona sem internet
- **Performance**: Carregamento rápido

## 🔄 Atualizações Recentes

### **v2.0 - Sistema Completo**
- ✅ Validação de CPF e telefone
- ✅ Confirmação de pagamentos
- ✅ Dashboard dinâmico
- ✅ Extrato completo
- ✅ Interface moderna

### **v1.0 - Base**
- ✅ Cadastro de clientes
- ✅ Criação de cobranças
- ✅ Listagem básica
- ✅ Armazenamento local

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**🎊 Sistema 100% funcional e pronto para uso!**