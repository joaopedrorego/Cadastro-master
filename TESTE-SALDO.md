# 🧪 Teste do Sistema de Saldo Dinâmico

## ✅ Checklist de Testes

### **1. Teste de Inicialização**
- [ ] Abrir `index.html` no navegador
- [ ] Verificar se os saldos aparecem no header
- [ ] Confirmar que os valores iniciais são R$ 0,00

### **2. Teste de Criação de Cobrança**
- [ ] Clicar em "Cobranças" no menu
- [ ] Preencher formulário de cobrança
- [ ] Clicar em "Emitir cobrança"
- [ ] Verificar se o saldo pendente aumenta
- [ ] Confirmar que o total geral também aumenta

### **3. Teste de Marcação como Paga**
- [ ] Clicar no ícone circular da cobrança
- [ ] Verificar se o ícone muda para check-circle
- [ ] Confirmar que o saldo disponível aumenta
- [ ] Verificar se o saldo pendente diminui
- [ ] Confirmar que o total geral permanece igual

### **4. Teste de Atualização Automática**
- [ ] Aguardar 2 segundos
- [ ] Verificar se os saldos se atualizam automaticamente
- [ ] Confirmar que não há erros no console

### **5. Teste de Persistência**
- [ ] Recarregar a página (F5)
- [ ] Verificar se os saldos permanecem corretos
- [ ] Confirmar que as cobranças mantêm seus status

## 🔧 Como Executar os Testes

### **Passo 1: Preparação**
```bash
# Abrir o arquivo index.html no navegador
# Abrir as ferramentas de desenvolvedor (F12)
# Ir para a aba Console
```

### **Passo 2: Teste Manual**
1. **Criar Cliente:**
   - Clicar em "Clientes"
   - Preencher: Nome, CPF, Telefone
   - Clicar em "Cadastrar cliente"

2. **Criar Cobrança:**
   - Clicar em "Cobranças"
   - Preencher: Descrição, Valor, Cliente
   - Clicar em "Emitir cobrança"
   - Verificar saldos no header

3. **Marcar como Paga:**
   - Clicar no ícone circular da cobrança
   - Verificar mudança visual
   - Confirmar atualização dos saldos

### **Passo 3: Verificação de Dados**
```javascript
// No console do navegador, executar:
const dados = JSON.parse(localStorage.getItem('bancoDados'))
console.log('Dados do localStorage:', dados)
console.log('Cobranças:', dados.cobrancas)
console.log('Clientes:', dados.clientes)
```

## 📊 Valores Esperados

### **Cenário de Teste:**
- Cliente: "João Silva"
- Cobrança: "Desenvolvimento Web" - R$ 1.500,00

### **Resultados Esperados:**
1. **Após criar cobrança:**
   - Saldo Disponível: R$ 0,00
   - Saldo Pendente: R$ 1.500,00
   - Total Geral: R$ 1.500,00

2. **Após marcar como paga:**
   - Saldo Disponível: R$ 1.500,00
   - Saldo Pendente: R$ 0,00
   - Total Geral: R$ 1.500,00

## 🐛 Possíveis Problemas

### **Problema 1: Saldos não aparecem**
- **Causa:** Elementos HTML não encontrados
- **Solução:** Verificar se os IDs estão corretos no HTML

### **Problema 2: Saldos não atualizam**
- **Causa:** Função de atualização não sendo chamada
- **Solução:** Verificar console para erros JavaScript

### **Problema 3: Dados não persistem**
- **Causa:** Chave do localStorage incorreta
- **Solução:** Verificar se está usando 'bancoDados'

### **Problema 4: Ícones não funcionam**
- **Causa:** Feather Icons não carregados
- **Solução:** Verificar se o script feather.replace() está sendo chamado

## ✅ Critérios de Sucesso

- [ ] Saldos aparecem no header
- [ ] Valores são formatados em R$
- [ ] Atualização automática funciona
- [ ] Marcação de status funciona
- [ ] Dados persistem após recarregar
- [ ] Não há erros no console
- [ ] Interface responsiva funciona

## 🎯 Resultado Final

Se todos os testes passarem, o sistema está funcionando corretamente!

### **Comandos Úteis para Debug:**
```javascript
// Verificar dados no localStorage
console.log(JSON.parse(localStorage.getItem('bancoDados')))

// Forçar atualização de saldos
Quadro.atualizarSaldos()

// Verificar elementos HTML
console.log(document.getElementById('saldo-disponivel'))
console.log(document.getElementById('saldo-pendente'))
console.log(document.getElementById('saldo-total'))
``` 