export default function decorate(block) {
  const paragraphs = block.querySelectorAll('p');
  const bgParagraph = paragraphs[1];
  const movieContext = paragraphs[2];
  let bgButton;
  let findMovieButton;
  let counter = 0;
  const colors = ['bg-1', 'bg-2', 'bg-3', 'bg-4'];

  if (!bgParagraph) return;

  function convertToBgColorButton() {
    bgButton = document.createElement('button');
    bgButton.type = 'button';
    bgButton.textContent = bgParagraph.textContent;
    bgParagraph.classList.add('button-wrapper');
    bgButton.classList.add('button', 'primary');
    bgParagraph.replaceChildren(bgButton);
  }

  function convertToFindMoviesButton() {
    findMovieButton = document.createElement('button');
    findMovieButton.type = 'button';
    findMovieButton.textContent = movieContext.textContent;
    movieContext.classList.add('button-wrapper');
    findMovieButton.classList.add('button', 'secondary');
    movieContext.replaceChildren(findMovieButton);
  }

  function changeColor() {
    bgButton.addEventListener('click', () => {
      block.classList.remove(...colors);
      block.classList.add(colors[counter]);
      counter = (counter + 1) % colors.length;
    });
  }

  function findMovies() {
    // TODO add try catch
    findMovieButton.addEventListener('click', async () => {
      const endpoint = 'https://782785-vaniilatrial-stage.adobeioruntime.net/api/v1/web/tmdb_proxy_manual_build/tmdb-search-movies?query=batman';
      const response = await fetch(endpoint);
      if (response.ok) {
        const data = await response.json();
        console.log(data);
      }
      // TODO add else condition
    });
  }

  convertToBgColorButton();
  convertToFindMoviesButton();
  changeColor();
  findMovies();
}
