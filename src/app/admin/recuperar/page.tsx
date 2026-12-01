import Link from 'next/link';
import { requestReset } from '../actions';
import { AuthForm } from '../AuthForm';
export default function Recuperar() {
  return (
    <main className="adm-login"><div style={{ width: '100%', maxWidth: 400 }}>
      <h1 style={{ textAlign: 'center' }}>Recuperar contraseña</h1><p className="sub" style={{ textAlign: 'center' }}>Te enviamos un enlace por email</p>
      <AuthForm action={requestReset} submit="Enviar enlace" okText="Si la cuenta existe, te enviamos un enlace. Revisá tu email." fields={[{ name: 'email', label: 'Email', type: 'email', auto: 'username' }]}>
        <Link href="/admin/login">Volver</Link>
      </AuthForm>
    </div></main>
  );
}
