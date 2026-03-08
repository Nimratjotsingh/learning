export default function Layout({ children }) {
  return (
    <>
        <header style={{background: "yellow"}}>
            <h1>Header</h1>
        </header>
        {children}
    </>
  );
}
