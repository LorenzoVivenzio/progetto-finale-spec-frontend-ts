import type { Game } from '../types';
import { useState, useCallback } from 'react';


export function useGames() {
    const [games, setGames] = useState<Game[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const url = "http://localhost:3001";

    const fetchGames = useCallback(async (search: string = "", category: string = "") => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${url}/games?search=${search}&category=${category}`);
            const dati: Game[] = await response.json();
            setGames(Array.isArray(dati) ? dati : []);
        } catch (err) {
            setError("Errore nel caricamento dei giochi");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    // Aggiungi gioco
    const addGame = async (nuovoGioco: Game) => {
        try {
            await fetch(`${url}/games`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuovoGioco),
            });
        } catch (err) {
            console.error("Errore aggiunta gioco", err);
        }
    };

    // Elimina Gioco
    const deleteGame = async (id: string) => {
        try {
            await fetch(`${url}/games/${id}`, {
                method: "DELETE",
            });
        } catch (err) {
            console.error("Errore eliminazione gioco", err);
        }
    };

    // Modifica gioco
    const updateGame = async (id: string, datiAggiornati: Game) => {
        try {
            await fetch(`${url}/games/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datiAggiornati),
            });
        } catch (err) {
            console.error("Errore modifica gioco", err);
        }
    };

    return {
        games,
        loading,
        error,
        fetchGames,
        addGame,
        deleteGame,
        updateGame
    };
}