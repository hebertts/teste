import * as Yup from 'yup';

export const visitSchema = Yup.object({
  companyName: Yup.string().required('Nome da empresa é obrigatório'),
  cnpj: Yup.string().required('CNPJ é obrigatório'),
  responsibleName: Yup.string().required('Nome do responsável é obrigatório'),
  phone: Yup.string().required('Telefone é obrigatório'),
  email: Yup.string().email('Email inválido').optional(),
  segment: Yup.string().optional(),
  estimatedRevenue: Yup.string().optional(),
  employeeCount: Yup.number()
    .typeError('Número de funcionários deve ser numérico')
    .optional(),
  status: Yup.string().oneOf(['conta_aberta', 'em_analise', 'perdido']).optional(),
  opportunity: Yup.string().oneOf(['alta', 'media', 'baixa']).optional(),
  notes: Yup.string().optional(),
});