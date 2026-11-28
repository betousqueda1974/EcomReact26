import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom';
import styles from "./Login.module.css";
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const auth = getAuth();

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        console.log("Usuario logueado:", user);
        toast.success("¡Inicio de sesión exitoso!");
        navigate('/');

        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;

          console.error("Error en el login:", errorCode, errorMessage);
          toast.error("Error: " + errorMessage);
          //alert("Error: " + errorMessage);
        });
  };

  return (
    <div className={styles.logincontainer}>
    <div className={styles.logincard}>
      <h2>Iniciar Sesión</h2>

      <form
        onSubmit={handleLogin}
        className={styles.loginform}
      >
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Ingresar
        </button>

        <p className={styles.registroLink}>
          ¿No tenés cuenta?{" "}
          <Link to="/registro">Registrate</Link>
        </p>

      </form>
    </div>
  </div>
  );
};
 
export default Login;
