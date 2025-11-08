"use client"
import { useState } from "react";

export default function FormularioTarefa ({onAdd}: {onAdd: (titulo: string) => void}) {
    const [titulo, setTitulo] = useState<string>('');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (titulo.trim() !== '') {
            onAdd(titulo);
            setTitulo('');
        }
    };

    return (
        <div className="border-2 border-black p-5 text-center">
            <h2>Formulário de Tarefa</h2>
            <form onSubmit={handleSubmit} className="h-full">
                <div className="flex flex-col gap-2">
                    <input type="text" value={titulo} className="border border-b-gray-500" onChange={(e) => setTitulo(e.target.value)}/>
                    <button type="submit" className="cursor-pointer py-2 px-4 bg-black text-white">Adicionar Tarefa</button>
                </div>
            </form>
        </div>
    );
}
