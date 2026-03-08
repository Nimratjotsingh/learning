import Link from "next/link"


function page() {
    const randomId = Math.floor(Math.random()*1000)
  return (
    <div>
        <h1>This chap belongs to routing concepts</h1>
        <ul>
            <li><Link href={"/dynamicRouting/searchParams"}>searchParams</Link></li>
            <li><Link href={"/dynamicRouting/" + randomId} >Params</Link></li>
            
        </ul>
    </div>
  )
}

export default page