import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { FaGift } from "react-icons/fa";

function Header() {

	const {getCartQuantity} = useCart();
	const {user, logout} = useAuth();
	const totalProductos = getCartQuantity();
	
	return <header className={styles.header}>
		<h1 className={styles.titulo}>
			<FaGift className={styles.logoIcon} />
			Souvenir Mall
		</h1>

		<nav className={styles.navbar}>
			<Link to="/inicio">Inicio</Link>
      <Link to="/productos">Productos</Link>
      <Link to="/nosotros">Contacto</Link>


			{user ? (
			<>
				{user.rol === "admin" && (
					<>
						<Link to="/gestion">Administración</Link>
						<Link to="/gestioncupones">Cupones</Link>
					</>
				)}

				<div className={styles.userSection}>
					<FaUserCircle className={styles.userIcon} />

					<span className={styles.userName}>
						{user.email.split("@")[0]}
					</span>

					<button
						className={styles.logoutButton}
						onClick={logout}
						title="Cerrar sesión"
					>
						<FiLogOut />
					</button>
				</div>
			</>
		) : (
			<Link to="/login">Login</Link>
		)}

			<Link to="/carrito" className={styles.carritoContainer}>
				<FaShoppingCart size={24} />

				{totalProductos > 0 && (
					<span className={styles.badge}>
						{totalProductos}
					</span>
				)}
			</Link>
    </nav>;
	</header>
}

export default Header;