import * as Yup from 'yup';

export const changePasswordSchema = Yup.object({
  currentPassword: Yup.string().required('Informe sua senha atual'),
  newPassword: Yup.string()
    .min(6, 'A nova senha deve ter pelo menos 6 caracteres')
    .required('Informe a nova senha'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'As senhas devem ser iguais')
    .required('Confirme a nova senha'),
});
