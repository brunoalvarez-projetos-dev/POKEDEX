const input = document.getElementById("pokemon")
const button = document.getElementById("btn-pesquisa")
const card = document.getElementById("card-pokemon")
const mensagem = document.getElementById("mensagem")
const sprite = document.getElementById("pokemon-sprite")
const nome = document.getElementById("pokemon-nome")
const id = document.getElementById("pokemon-id")
const tipo = document.getElementById("pokemon-tipo")
const altura = document.getElementById("pokemon-altura")
const peso = document.getElementById("pokemon-peso")
const btnMusica = document.getElementById("btn-musica")

let audioAtual = null

// Configuração da música de fundo (musica.mp3 na pasta POKEDEX)
const musicaFundo = new Audio("musica.mp3")
musicaFundo.loop = true
musicaFundo.volume = 0.25

// Liga ou desliga a música pelo botão no topo da Pokédex
btnMusica.addEventListener("click", () => {
    if (musicaFundo.paused) {
        musicaFundo.play()
        btnMusica.textContent = "🔊"
    } else {
        musicaFundo.pause()
        btnMusica.textContent = "🔇"
    }
})

async function pesquisa() {
    const termo = input.value.toLowerCase().trim()
    if (!termo) return

    mensagem.textContent = ""

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${termo}`)
        if (!response.ok) throw new Error("Pokémon não encontrado")

        const data = await response.json()

        // Para a música de fundo e atualiza o ícone assim que o Pokémon carregar
        musicaFundo.pause()
        musicaFundo.currentTime = 0
        btnMusica.textContent = "🔇"

        id.textContent = data.id
        nome.textContent = data.name
        altura.textContent = `${data.height / 10} m`
        peso.textContent = `${data.weight / 10} kg`
        tipo.textContent = data.types.map(item => item.type.name).join(" / ")

        // Carrega o GIF animado (ou a imagem padrão se o Pokémon não tiver GIF)
        const gif = data.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default
        sprite.src = gif || data.sprites.front_default

        // Toca o grito oficial do Pokémon e salva para repetir ao clicar na imagem
        if (data.cries && data.cries.latest) {
            const som = new Audio(data.cries.latest)
            som.volume = 0.4
            audioAtual = som
            som.play()
        }
    } catch (erro) {
        mensagem.textContent = "Pokémon não encontrado!"
        console.error(erro)
    }
}

button.addEventListener("click", pesquisa)

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") pesquisa()
})

// Toca o som novamente ao clicar na imagem do Pokémon
sprite.style.cursor = "pointer"
sprite.addEventListener("click", () => {
    if (audioAtual) {
        audioAtual.currentTime = 0
        audioAtual.play()
    }
})