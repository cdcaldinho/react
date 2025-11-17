const { useState } = React;

function Card({ titulo, preco, imagem, descricao }) {

    const [aberto, setAberto] = useState(false);

    function toggleCard() {
        setAberto(!aberto);
    }

    return (
        <div className="card" onClick={toggleCard}>
            <img className="card-img" src={imagem} alt={titulo} />

            <h3 className="card-title">{titulo}</h3>
            <p className="card-price">R$ {preco}</p>

            <div className={`card-info ${aberto ? "expanded" : ""}`}>
                <p className="card-description">{descricao}</p>
            </div>
        </div>
    );
}

function App() {
    return (
        <div className="container">

            <Card
                titulo="Smart TV 50'' 4K"
                preco="2.899,00"
                imagem="https://i5.walmartimages.com/seo/Samsung-50-Class-Crystal-UHD-U7900F-4K-Smart-TV-2025-UN50U7900FFXZA_6c182b43-6ec9-427f-a75a-4d84b6e582b1.c3dc3994fcfa65c75f6f68fdc82bca33.jpeg"
                descricao="Essa Smart TV possui resolução 4K, HDR, controle por voz, Wi-Fi integrado e ótima qualidade de imagem para filmes e jogos."
            />

            <Card
                titulo="Acer nitro 5 Gaming"
                preco="4.799,00"
                imagem="https://m.media-amazon.com/images/I/71JZU53KorL._AC_UF894,1000_QL80_.jpg"
                descricao="Equipado com Intel i5, 16GB RAM e GTX 1650, este notebook é excelente para jogos, design, programação e multitarefas pesadas."
            />

            <Card
                titulo="Geladeira Inox Frost Free"
                preco="7.299,00"
                imagem="https://dleyjack4mlu0.cloudfront.net/Custom/Content/Products/48/79/4879_refrigerador-brastemp-bro85ak-inverse-3-portas-554l_m2_638122530710775001.webp"
                descricao="Geladeira duplex frost free com 400 litros de capacidade, baixo consumo de energia e tecnologia para manter alimentos frescos por mais tempo."
            />

        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
