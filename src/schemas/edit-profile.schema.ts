import * as Yup from 'yup';

export const editProfileSchema = Yup.object({
  name: Yup.string().trim().required('O nome é obrigatório'),
  email: Yup.string()
    .email('Digite um email válido')
    .required('O email é obrigatório'),
  // A senha atual só é exigida quando o email muda; essa regra é validada na tela.
  currentPassword: Yup.string(),
});
