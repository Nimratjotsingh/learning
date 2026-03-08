import Link from "next/link";
 
export default function Home() {
  return (
    <div>
      <h1>Welcome to my home</h1>
      <Link href="/about"><button>About</button></Link>
      <hr></hr>
      <Link href="/dynamicRouting"><button>dynamicRouting</button></Link>
      <hr></hr>
      <Link href="/layout"><button>layout vs page</button></Link>
    </div>
  );
}
