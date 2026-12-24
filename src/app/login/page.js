import AuthForm from '@/components/AuthForm';

export default async function LoginPage({ searchParams }) {
  const { redirect } = await searchParams;
  return <AuthForm mode="login" redirect={redirect} />;
}
