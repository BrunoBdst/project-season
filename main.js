//pegando o input select e o container onde será armazenado o conteudo.
const selectSeason = document.querySelector("#select-input");
const main = document.querySelector("main");

//evento mudança, que chama a função de renderizar a estação
selectSeason.addEventListener("change", renderSeason);

//criando imagem.
let imageSeason = document.createElement("img");
imageSeason.classList.add("img-season");
imageSeason.style.width = "300px";

//criando o texto.
let aboutSeason = document.createElement("p");
aboutSeason.classList.add("about-season-text");
aboutSeason.innerText = "As quatro estações do ano ocorrem devido à inclinação do eixo da Terra em relação ao Sol e ao seu movimento de translação.";
aboutSeason.style.fontSize = "20px"
aboutSeason.style.fontWeight = "600";

//armazenando ambos(imagem/texto) no container .
main.appendChild(imageSeason);
main.appendChild(aboutSeason);

//função que renderiza a estação do ano.
function renderSeason() {

    //variavel com o valor da opção.
    let season = selectSeason.value;

    //condicional para determinal qual estação será renderizada.
    switch (season) {
        case "summer":
            imageSeason.src = "images/pexels-tetiana-hutsu-2151030711-33937737.jpg";
            aboutSeason.innerText = "Maior incidência de radiação solar direta.";
            break;

        case "winter":
            imageSeason.src = "images/pexels-magda-ehlers-pexels-35636169.jpg";
            aboutSeason.innerText = "Menor incidência de luz solar; o ar costuma ficar mais seco em diversas áreas.";
            break;

        case "autumn":
            imageSeason.src = "images/pexels-hobiphotography-18660410.jpg";
            aboutSeason.innerText = "É a estação das colheitas e da queda das folhas em muitas regiões. Os dias começam a ficar mais curtos.";
            break;
        case "spring":
            imageSeason.src = "images/pexels-ceyda-guven-2143119216-36538647.jpg";
            aboutSeason.innerText = "Conhecida pelo florescimento de diversas espécies de plantas e pelo equilíbrio gradual entre a duração do dia e da noite.";
            break;
        default:
            imageSeason.src = "";
            aboutSeason.innerText = "As quatro estações do ano ocorrem devido à inclinação do eixo da Terra em relação ao Sol e ao seu movimento de translação.";
    }
}