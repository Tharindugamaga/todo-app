import TodoList from "../app/components/TodoList";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-6">My To-Do List</h1>
      <TodoList />
    </main>
  );
}
