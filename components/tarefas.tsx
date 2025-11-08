"use client"
import TarefaType from "@/components/types/tarefa";
import { useState } from "react";
import FormularioTarefa from "./formularioTarefa";
import ListaTarefas from "./listaTarefas";

export default function Tarefas() {
    const [tarefas, setTarefas] = useState<TarefaType[]>([]);

    const adicionarTarefa = (titulo: string) => {
        const novaTarefa = { 
            id: Date.now(),
            titulo: titulo,
            concluida: false
         };
        setTarefas([...tarefas, novaTarefa]);
    };

    const marcarConcluida = (id: number) => {
        setTarefas(tarefas.map((tarefa) => {
            if (tarefa.id === id) {
                return { ...tarefa, concluida: !tarefa.concluida };
            }
            return tarefa;
        }));
    };

    const removerTarefa = (id: number) => {
        setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
    };

    const tarefasPendentes = () => {
        return tarefas.filter((tarefa) => !tarefa.concluida);
    };

    const tarefasConcluidas = () => {
        return tarefas.filter((tarefa) => tarefa.concluida);
    };

    return (
        <div className="flex flex-row gap-2">
            <FormularioTarefa onAdd={adicionarTarefa} />
            <div className="border-2 border-black p-5 text-center gap-5">
                <ListaTarefas tarefas={tarefas} marcarConcluida={marcarConcluida} removerTarefa={removerTarefa} />
                <p>Tarefas pendentes: {tarefasPendentes().length}</p>
                <p>Tarefas concluídas: {tarefasConcluidas().length}</p>
            </div>         
        </div>
    );
}