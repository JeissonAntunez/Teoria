import { useState } from "react";

export const Contador = () => {
    const [contador, setContador] = useState(0);

    // Función para volver a cero
    const reiniciar = () => setContador(0);

    if (contador === 10) {
        return (
            <div>
                <p>Contador: {contador} - ¡Has alcanzado el límite!</p>
                <button onClick={reiniciar}>Reiniciar</button>
            </div>
        );
    }

    return (
        <div>
            <p>Contador: {contador}</p>
            <button onClick={() => setContador(contador + 1)}>
                Incrementar
            </button>
            {/* También puedes ponerlo aquí para reiniciar en cualquier momento */}
            <button onClick={reiniciar} style={{ marginLeft: '10px' }}>
                Reiniciar
            </button>
        </div>
    );
};
