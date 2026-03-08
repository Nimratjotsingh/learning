export const metadata = {
  title: 'Search Params',
}
export default async function page({searchParams}) {
    console.log(await searchParams);
  return (
    <div>
        <h1>This page belongs to search params</h1>
    </div>
  )
}
