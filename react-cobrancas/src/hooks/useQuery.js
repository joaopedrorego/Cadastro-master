import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  categoryService,
  transactionService,
  goalService,
  insightService,
} from '../services/api';
import toast from 'react-hot-toast';

// Query Keys
export const QUERY_KEYS = {
  CATEGORIES: 'categories',
  CATEGORY: 'category',
  TRANSACTIONS: 'transactions',
  TRANSACTION: 'transaction',
  TRANSACTION_SUMMARY: 'transaction-summary',
  GOALS: 'goals',
  GOAL_STATS: 'goal-stats',
  INSIGHTS: 'insights',
  CATEGORY_STATS: 'category-stats',
};

// Hooks para Categorias
export const useCategories = (filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES, filters],
    queryFn: () => categoryService.getAll(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

export const useCategory = (id) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORY, id],
    queryFn: () => categoryService.getById(id),
    enabled: !!id,
  });
};

export const useCategoryStats = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.CATEGORY_STATS],
    queryFn: () => categoryService.getStats(),
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};

// Hooks para Transações
export const useTransactions = (filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTIONS, filters],
    queryFn: () => transactionService.getAll(filters),
    staleTime: 30 * 1000, // 30 segundos
  });
};

export const useTransaction = (id) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTION, id],
    queryFn: () => transactionService.getById(id),
    enabled: !!id,
  });
};

export const useTransactionSummary = (filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TRANSACTION_SUMMARY, filters],
    queryFn: () => transactionService.getSummary(filters),
    staleTime: 1 * 60 * 1000, // 1 minuto
  });
};

// Hooks para Metas
export const useGoals = (filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GOALS, filters],
    queryFn: () => goalService.getAll(filters),
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};

export const useGoalStats = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.GOAL_STATS],
    queryFn: () => goalService.getStats(),
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};

// Hooks para Insights
export const useInsights = (period = 'month') => {
  return useQuery({
    queryKey: [QUERY_KEYS.INSIGHTS, period],
    queryFn: () => insightService.getFinancialOverview(period),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

// Mutations para Categorias
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoryService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Categoria criada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao criar categoria';
      toast.error(message);
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => categoryService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY, id] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Categoria atualizada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao atualizar categoria';
      toast.error(message);
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoryService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORIES] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Categoria deletada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao deletar categoria';
      toast.error(message);
    },
  });
};

// Mutations para Transações
export const useCreateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTION_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.INSIGHTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Transação criada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao criar transação';
      toast.error(message);
    },
  });
};

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => transactionService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTION, id] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTION_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.INSIGHTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Transação atualizada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao atualizar transação';
      toast.error(message);
    },
  });
};

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: transactionService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TRANSACTION_SUMMARY] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.INSIGHTS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CATEGORY_STATS] });
      toast.success('Transação deletada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao deletar transação';
      toast.error(message);
    },
  });
};

// Mutations para Metas
export const useCreateGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: goalService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GOALS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GOAL_STATS] });
      toast.success('Meta criada com sucesso!');
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Erro ao criar meta';
      toast.error(message);
    },
  });
};