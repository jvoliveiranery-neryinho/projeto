function ToggleMode() {
    const html = document.documentElement
    html.classList.toggle("light")
    
    // pegar a tag img
    const img = document.querySelector("#profile img")

    // substituir a imagem e a descrição (alt)
    if (html.classList.contains("light")) {
        // se tiver light mode, adicionar a imagem light e seu alt
        img.setAttribute("src", "./assets/avatar-light.png")
        img.setAttribute("alt","Retrato de um jovem de pele parda e cabelo cacheado curto, olhando para a frente, vestindo camisa branca e blazer escuro, com estante desfocada ao fundo.")
    } else {
        // set tiver sem light mode, manter a imagem normal e o alt escuro
        img.setAttribute("src", "./assets/avatar.png")
        img.setAttribute("alt","Retrato a preto e branco de um jovem de cabelo curto encaracolado, vestido com fato e gravata escuros, a olhar para a direita.")
    }
}