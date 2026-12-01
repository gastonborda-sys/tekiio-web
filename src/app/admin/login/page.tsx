import Link from 'next/link';
import { signIn } from '../actions';
import { AuthForm } from '../AuthForm';
const E: Record<string, string> = { perfil: 'Tu usuario no tiene acceso al CMS. Pedile el alta a un Administrador.', enlace: 'El enlace venció. Pedí uno nuevo.' };
export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <main className="adm-login"><div style={{ width: '100%', maxWidth: 400 }}>
      <h1 style={{ textAlign: 'center' }}>Tekiio CMS</h1><p className="sub" style={{ textAlign: 'center' }}>Ingresá con tu cuenta</p>
      {e && E[e] && <p className="err" role="alert">{E[e]}</p>}
      <AuthForm action={signIn} submit="Ingresar" remember fields={[{ name: 'email', label: 'Email', type: 'email', auto: 'username' }, { name: 'password', label: 'Contraseña', type: 'password', auto: 'current-password' }]}>
        <Link href="/admin/recuperar">Olvidé mi contraseña</Link>
      </AuthForm>
    </div></main>
  );
}
