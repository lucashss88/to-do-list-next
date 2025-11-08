import Tarefas from "@/components/tarefas";

export default function Home() {

  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen bg-amber-50 text-black">
        <h1 className="text-4xl font-bold mb-4">Welcome to the Home Page</h1>
        <Tarefas />
      </div>
    </>
  );
}
