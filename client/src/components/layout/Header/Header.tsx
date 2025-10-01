import Image from "next/image";
import styles from "./Header.module.scss";
import { PropsHeader } from "./interfaces";
import logo from "@/assets/image/black-logo.webp";
import Link from "next/link";
import { navItem } from "@/constants/config";

function Header({}: PropsHeader) {
  return (
    <div className={styles.container}>
      <Image src={logo} alt="Logo" />
      <div className={styles.navMenu}>
        {navItem.map((n) => (
          <Link key={n.id} href={n.url}>
            {n.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Header;
