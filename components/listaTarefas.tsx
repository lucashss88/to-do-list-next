import Tarefa from "./tarefa";
import TarefaType from "./types/tarefa";

type Props = {
    tarefas: TarefaType[];
    marcarConcluida: (id: number) => void;
    removerTarefa: (id: number) => void;
}

export default function ListaTarefas({tarefas, marcarConcluida, removerTarefa}: Props) {
  return (
    <div className="h-40 overflow-y-scroll w-72 overflow-x-scroll mb-2">
        <div>Lista de tarefas</div>
        <ul>
            {tarefas.map((tarefa) => (
               <Tarefa
                    key={tarefa.id}
                    tarefa={tarefa}
                    marcarConcluida={marcarConcluida}
                    removerTarefa={removerTarefa}
                />
            ))}
        </ul>
    </div>
  );
}
