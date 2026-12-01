import { useEffect, useState } from "react";

import { Container } from "../components/ui/Container";
import { perfil } from "../data/perfil";

interface ItemNavegacao {
    indice: string
    rotulo: string
    href: string
}

const itensNavegacao: ItemNavegacao[] = [
    { indice: "01", rotulo: "PROJETOS", href: "#projetos"},
    { indice: "02", rotulo: "STACK", href: "#stack"},
    { indice: "03", rotulo: "PERFIL", href: "#perfil"},
    { indice: "04", rotulo: "CONTATO", href: "#contato"}
];


export function Navbar() {
    const [menuAberto, setMenuAberto] = useState(false)


    useEffect(() => {
        if (!menuAberto) return

        function fecharComEsc(event: KeyboardEvent) {
            if (event.key === 'Escape') setMenuAberto(false)
        }

        document.addEventListener("keydown", fecharComEsc)
        return () => document.removeEventListener("keydown", fecharComEsc)
    }, [menuAberto])
    
}