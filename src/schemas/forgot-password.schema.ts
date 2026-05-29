import * as Yup from 'yup';

export const forgotPasswordSchema = Yup.object({
  email: Yup.string()
    .email('Digite um email válido')
    .required('O email é obrigatório'),
});
