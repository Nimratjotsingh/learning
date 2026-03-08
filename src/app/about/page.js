import Link from "next/link";

export default function about(){
    return(
        <div>
            <h1>Welcome to about page</h1>
            <Link href="/"><button>Move to home</button></Link>
        </div>
    )
}