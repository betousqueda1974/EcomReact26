import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {getAuth, createUserWithEmailAndPassword} from 'firebase/auth';
import styles from "./Registro.module.css";
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

//Se registra nuevo usuario contra Authenticaton de Firebase.
//Pero no está guardando el usuario con su rol en la colección Usuarios.
//Para eso hay que agregar al momento que lo crea en autenticacion,
//también crearlo en la colección Usuarios. Generalmetne con el rol user.
const Registro = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const auth = getAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reseteamos cualquier error previo
    setError(null);

    try {
      // Intentamos crear el nuevo usuario en Firebase
      await createUserWithEmailAndPassword(auth, email, password);

      // Si la creación es exitosa, lo redirigimos al inicio.
      // Firebase ya gestiona el estado de sesión automáticamente.
      toast.success("Usuario creado con éxito");
      navigate('/');

    } catch (error) {

      // Aquí es donde manejamos el caso específico que nos interesa.
      if (error.code === 'auth/email-already-in-use') {

        const result = await Swal.fire({
          icon: "question",
          title: "Usuario existente",
          text: "Este correo electrónico ya está registrado. ¿Deseás iniciar sesión?",
          showCancelButton: true,
          confirmButtonText: "Ir a Login",
          cancelButtonText: "Cancelar",
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#6c757d"
        });

        if (result.isConfirmed) {
          // Si el usuario confirma, lo redirigimos a login.
          navigate('/login');
        } else {
          // Si el usuario cancela, lo redirigimos al inicio.
          navigate('/');
        }

      } else {

        // Para cualquier otro error (contraseña débil, email inválido, etc.)
        setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');

        toast.warn("Error al registrar nuevo usuario");
      }
    }
  };

  return (
    <div className={styles.authcontainer}>

      <h2>Crear una nueva cuenta</h2>

      <form onSubmit={handleSubmit}>

        <div className={styles.formgroup}>
          <label>Correo Electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />
        </div>

        <div className={styles.formgroup}><label>Contraseña</label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        {error && (
          <p className={styles.errormessage}>
            {error}
          </p>
        )}

        <button type="submit">
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Registro;