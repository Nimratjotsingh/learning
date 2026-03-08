export default async function page({params}) {
    const {first} = await params;
  return (
    <div>
      <h1>This page id is {first}</h1>
      <div>
        <h2>Comments</h2>
      </div>
    </div>
  )
}