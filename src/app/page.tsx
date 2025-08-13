import Counter from "./components/Counter";

export default async function Home() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    next: {
      revalidate: 60,
    },
  });
  const data = await response.json();

  await new Promise(res => setTimeout(res, 3000))

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Home</h1>
      <p className="text-lg">{data.title}</p>
      <p className="text-sm">{data.body}</p>
      <Counter />
    </main>
  );
}
