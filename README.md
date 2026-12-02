# Gramado — Serra Gaúcha Guide

## About the Project

Educational website showcasing Gramado, in Rio Grande do Sul, as a tourist destination. The goal is to gather introductory information about the city and help visitors discover attractions, find accommodation options, and locate the municipality.

**Theme:** Tourist guide for a city/region.

**Target Audience:** People interested in visiting or planning a trip to Gramado.

## Technologies

- Semantic HTML5
- Responsive external CSS
- External JavaScript for accessibility and interactions
- Local images organized in `assets/images`
- Web Speech API for text-to-speech, when supported by the browser

## Pages

- `index.html` — presentation of the city, historical context, and shortcuts to the guide.

- `pages/attractions.html` — selection of attractions and links to their respective official websites.

- `pages/hotels.html` — guidelines and external links for searching for accommodation.

- `pages/mapa.html` — location, illustrative map, and navigation link.

All pages have a common menu and accessibility tools: increase/decrease text size, toggle high contrast, start and stop text reading aloud. Text scaling and contrast are saved in this browser. On the homepage, the **Ask Questions** button opens a form with subject selection and a details field; submission shows a confirmation in the browser itself and does not send messages to a server.

## Directory Structure

├── index.html
├── README.md
├── pages/
│ ├── atrações.html
│ ├── hotéis.html
│ └── mapa.html
├── assets/
│ ├── css/style.css
│ ├── images/
│ ├── js/script.js
│ └── links/


## How to run

1. Download or clone the project files.

2. Open `index.html` in your browser. For an experience closer to a published website, serve the folder with a local HTTP server, such as the VS Code Live Server extension.
3. Use the menu to navigate between the four pages. External links require an internet connection.

## Publishing and Domain

The project can be published for free on GitHub Pages, Netlify, or Vercel. For GitHub Pages, upload the files to a repository and enable publishing the correct branch/folder in the repository settings.

**Public URL:** not yet published. Fill in this field after deploying: `https://<username>.github.io/<repository>/`.

**Domain Simulation:** for the purposes of this activity, you can check the availability of `guiadegramado.com.br` at an authorized registrar. The query is only a simulation; a domain has not been contracted or paid for.

## Testing

The test plan and verification status are in [`docs/relatorio-testes.md`](docs/relatorio-testes.md). External tools and publishing must be performed by the student after hosting the website.

------------------------------------------------------------------------------------------------------TRADUÇÃO------------------------------------------------------------------

# Gramado — Guia da Serra Gaúcha

## Sobre o projeto

Site educativo de apresentação turística de Gramado, no Rio Grande do Sul. O objetivo é reunir informações introdutórias sobre a cidade e ajudar o visitante a conhecer atrações, consultar opções de hospedagem e localizar o município.

**Tema:** guia turístico de uma cidade/região.  
**Público:** pessoas interessadas em conhecer ou planejar uma visita a Gramado.

## Tecnologias

- HTML5 semântico
- CSS externo responsivo
- JavaScript externo para acessibilidade e interações
- Imagens locais organizadas em `assets/images`
- API Web Speech para leitura em voz alta, quando suportada pelo navegador

## Páginas

- `index.html` — apresentação da cidade, contexto histórico e atalhos para o guia.
- `pages/atrações.html` — seleção de atrações e links para os respectivos sites oficiais.
- `pages/hotéis.html` — orientações e links externos para pesquisar hospedagem.
- `pages/mapa.html` — localização, mapa ilustrativo e link para navegação.

Todas as páginas possuem menu comum e ferramentas de acessibilidade: aumentar/diminuir o texto, alternar alto contraste, iniciar a leitura em voz alta e interrompê-la. A escala de texto e o contraste ficam salvos neste navegador. Na página inicial, o botão **Tirar Dúvidas** abre um formulário com seleção de assunto e campo de detalhes; o envio demonstra uma confirmação no próprio navegador e não encaminha mensagens a um servidor.

## Estrutura de diretórios



├── index.html
├── README.md
├── pages/
│ ├── atrações.html
│ ├── hotéis.html
│ └── mapa.html
├── assets/
│ ├── css/style.css
│ ├── images/
│ ├── js/script.js
│ └── links/


## Como executar

1. Baixe ou clone os arquivos do projeto.
2. Abra `index.html` no navegador. Para uma experiência mais próxima de um site publicado, sirva a pasta com um servidor HTTP local, como a extensão Live Server do VS Code.
3. Use o menu para navegar entre as quatro páginas. Os links externos necessitam de conexão com a Internet.

## Publicação e domínio

O projeto pode ser publicado gratuitamente no GitHub Pages, Netlify ou Vercel. Para o GitHub Pages, envie os arquivos para um repositório e habilite a publicação da branch/pasta correta nas configurações do repositório.

**URL pública:** ainda não publicada. Preencha este campo após fazer o deploy: `https://<usuario>.github.io/<repositorio>/`.

**Simulação de domínio:** para fins da atividade, pode-se pesquisar a disponibilidade de `guiadegramado.com.br` em um registrador autorizado. A consulta é apenas uma simulação; não foi contratado nem pago um domínio.

## Testes

O plano de testes e o estado das verificações estão em [`docs/relatorio-testes.md`](docs/relatorio-testes.md). Ferramentas externas e publicação devem ser executadas pelo estudante após hospedar o site.

-------------------------------------------------------------------------TRADUCCÍON---------------------------------------------------------------------------------------------

# Gramado — Guía de la Serra Gaúcha

## Sobre el Proyecto

Sitio web educativo que presenta Gramado, en Rio Grande do Sul, como destino turístico. El objetivo es recopilar información introductoria sobre la ciudad y ayudar a los visitantes a descubrir atracciones, encontrar alojamiento y ubicar el municipio.

**Tema:** Guía turística de una ciudad/región.

**Público objetivo:** Personas interesadas en visitar o planificar un viaje a Gramado.

## Tecnologías

- HTML5 semántico
- CSS externo responsivo
- JavaScript externo para accesibilidad e interacción
- Imágenes locales organizadas en `assets/images`

- API de reconocimiento de voz web (Web Speech API) para conversión de texto a voz, cuando el navegador lo admite

## Páginas

- `index.html`: presentación de la ciudad, contexto histórico y accesos directos a la guía.

- `pages/attractions.html`: selección de atracciones y enlaces a sus respectivos sitios web oficiales.

- `pages/hotels.html`: guía y enlaces externos para buscar alojamiento.

- `pages/mapa.html`: ubicación, mapa ilustrativo y enlace de navegación.

Todas las páginas comparten un menú común y herramientas de accesibilidad: aumentar/disminuir el tamaño del texto, activar/desactivar el alto contraste, iniciar/detener la lectura en voz alta. El tamaño y el contraste del texto se guardan en este navegador. En la página de inicio, el botón **Hacer preguntas** abre un formulario con selección de tema y un campo para detalles; al enviarlo, se muestra una confirmación en el navegador y no se envía ningún mensaje a un servidor.

## Estructura de directorios



├── index.html
├── README.md
├── pages/
│ ├── atrações.html
│ ├── hotéis.html
│ └── mapa.html
├── assets/
│ ├── css/style.css
│ ├── images/
│ ├── js/script.js
│ └── links/




## Cómo ejecutar

1. Descarga o clona los archivos del proyecto.

2. Abre `index.html` en tu navegador. Para una experiencia más similar a la de un sitio web publicado, sirva la carpeta con un servidor HTTP local, como la extensión VS Code Live Server.

3. Use el menú para navegar entre las cuatro páginas. Los enlaces externos requieren conexión a internet.

## Publicación y Dominio

El proyecto se puede publicar gratuitamente en GitHub Pages, Netlify o Vercel. Para GitHub Pages, suba los archivos a un repositorio y habilite la publicación de la rama/carpeta correcta en la configuración del repositorio.

**URL pública:** Aún no publicada. Complete este campo después de la implementación: `https://<nombre de usuario>.github.io/<repositorio>/`.

**Simulación de dominio:** Para esta actividad, puede verificar la disponibilidad de `guiadegramado.com.br` en un registrador autorizado. La consulta es solo una simulación; no se ha contratado ni pagado ningún dominio.

## Pruebas

El plan de pruebas y el estado de verificación se encuentran en [`docs/relatorio-testes.md`](docs/relatorio-testes.md). El estudiante deberá utilizar herramientas externas y realizar la publicación después de alojar el sitio web.