import AuthForm from '@/components/AuthForm';

export default async function RegisterPage({ searchParams }) {
  const { redirect } = await searchParams;
  return <AuthForm mode="register" redirect={redirect} />;
}
