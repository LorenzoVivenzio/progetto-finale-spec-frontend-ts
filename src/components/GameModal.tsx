import { useState } from 'react';
import type { Game } from '../types';

type Props = {
    game: Game | null;
    onSave: (formData: Game) => void;
    onClose: () => void;
};

function GameModal({ game, onSave, onClose }: Props) {

    // Se "game" è passato → siamo in modalità EDIT, altrimenti CREATE
    const [formData, setFormData] = useState<Game>(
        game || { id: "", title: "", category: "", price: 0, rating: 0, developer: "", description: "", platform: "", hours: 0, createdAt: "", updatedAt: "" }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...formData,
            price: Number(formData.price),
            rating: Number(formData.rating),
            hours: Number(formData.hours),
        });
        onClose();
    };

    const inputStyle: React.CSSProperties = {
        backgroundColor: "#0f1117",
        border: "1px solid #2d3148",
        borderRadius: "8px",
        padding: "9px 14px",
        color: "#e2e8f0",
        width: "100%",
        outline: "none",
        marginBottom: "12px"
    }

    const labelStyle: React.CSSProperties = {
        color: "#94a3b8",
        fontSize: "0.75rem",
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        display: "block",
        marginBottom: "5px"
    }

    return (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1050 }}>
            <div style={{ backgroundColor: "#1a1d27", border: "1px solid #2d3148", borderRadius: "14px", width: "100%", maxWidth: "500px", overflow: "hidden" }}>

                <div style={{ backgroundColor: "#0f1117", borderBottom: "1px solid #2d3148", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h5 style={{ color: "#fff", fontWeight: "700", margin: 0 }}>
                        {game ? "✏️ Modifica Gioco" : "➕ Aggiungi Gioco"}
                    </h5>
                    <button onClick={onClose} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "1.3rem", cursor: "pointer", lineHeight: 1 }}>✕</button>
                </div>

                <div style={{ padding: "20px" }}>
                    <label style={labelStyle}>Titolo</label>
                    <input name="title" style={inputStyle} placeholder="Es. The Witcher 3" value={formData.title} onChange={handleChange} />

                    <label style={labelStyle}>Categoria</label>
                    <select name="category" style={{ ...inputStyle }} value={formData.category} onChange={handleChange}>
                        <option value="">Seleziona categoria</option>
                        <option value="RPG">RPG</option>
                        <option value="Action">Action</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Simulation">Simulation</option>
                    </select>

                    <div className="row g-3">
                        <div className="col-6">
                            <label style={labelStyle}>Prezzo (€)</label>
                            <input name="price" type="number" style={inputStyle} placeholder="Es. 29.99" value={formData.price} onChange={handleChange} />
                        </div>
                        <div className="col-6">
                            <label style={labelStyle}>Rating (1-5)</label>
                            <input name="rating" type="number" style={inputStyle} placeholder="Es. 4" min="1" max="5" value={formData.rating} onChange={handleChange} />
                        </div>
                        <div className="col-6">
                            <label style={labelStyle}>Sviluppatore</label>
                            <input name="developer" style={inputStyle} placeholder="Es. CD Projekt" value={formData.developer} onChange={handleChange} />
                        </div>
                        <div className="col-6">
                            <label style={labelStyle}>Piattaforma</label>
                            <input name="platform" style={inputStyle} placeholder="Es. PC, PS5..." value={formData.platform} onChange={handleChange} />
                        </div>
                    </div>

                    <label style={labelStyle}>Ore di gioco</label>
                    <input name="hours" type="number" style={inputStyle} placeholder="Es. 60" value={formData.hours} onChange={handleChange} />

                    <label style={labelStyle}>Descrizione</label>
                    <textarea name="description" style={{ ...inputStyle, resize: "vertical" }} rows={3} placeholder="Breve descrizione..." value={formData.description} onChange={handleChange} />
                </div>

                <div style={{ borderTop: "1px solid #2d3148", padding: "14px 20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={onClose} style={{ backgroundColor: "transparent", border: "1px solid #2d3148", borderRadius: "8px", padding: "8px 18px", color: "#94a3b8", cursor: "pointer" }}>
                        Annulla
                    </button>
                    <button onClick={handleSubmit} style={{ backgroundColor: "#7c3aed", border: "none", borderRadius: "8px", padding: "8px 20px", color: "#fff", fontWeight: "600", cursor: "pointer" }}>
                        Salva
                    </button>
                </div>

            </div>
        </div>
    );
}

export default GameModal;