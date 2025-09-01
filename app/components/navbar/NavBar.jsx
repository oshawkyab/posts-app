import Link from "next/link";
import React from "react";
import styles from './navbar.module.css'

const NavBar = () => {
  return (
    <nav className={`${styles.nav} bg-light rounded px-2 py-3 container-lg `}>
      <Link className={`text-dark text-decoration-none py-1 px-3 text-center shadow-lg  rounded-3 ${styles.link}`} href={"/"}>Home</Link>
      <Link className={`text-dark text-decoration-none py-1 px-3 text-center shadow-lg  rounded-3 ${styles.link}`} href={"/posts"}>Posts</Link>
    </nav>
  );
};

export default NavBar;
