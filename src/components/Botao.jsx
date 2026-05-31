function Botao({ texto = "Comprar",cor="verde", aoClicar }) {
    //Mapiei o nome da cor em portugues para o CSS entender
    const corDeFundo = cor ==="verde" ? "green" : cor;
    return (
        <button className="btn" onClick={aoClicar}
        style={{backgroundColor: corDeFundo, color:"white", border:"none",padding: "8px 16px", cursor:"pointer"}}>
        {texto}
        </button>
    );
}
export default Botao;