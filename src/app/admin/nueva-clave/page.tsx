import { setPassword } from '../actions';
import { AuthForm } from '../AuthForm';
export default function NuevaClave() {
  return (
    <main className="adm-login"><div style={{ width: '100%', maxWidth: 400 }}>
      <h1 style={{ textAlign: 'center' }}>Nueva contraseña</h1><p className="sub" style={{ textAlign: 'center' }}>Mínimo 10 caracteres</p>
      <AuthForm action={setPassword} submit="Guardar" fields={[{ name: 'password', label: 'Contraseña nueva', type: 'password', auto: 'new-password' }, { name: 'password2', label: 'Repetir contraseña', type: 'password', auto: 'new-password' }]} />
    </div></main>
  );
}
