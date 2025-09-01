import styles from "./page.module.css";
console.log("Hello, Next.js 15!");

export default function Home() {
  return (
    <div className={`${styles.home}`}>
      <h1 className={`${styles.title}`}>Welcome in our blog</h1>
    </div>
     
  );
}
