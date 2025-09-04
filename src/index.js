import "./reset.css"; 
import "./styles.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { getData } from './fetch_data.js';
import updateDom from './update_dom.js'

const searchButton = document.querySelector('button')
const searchBar = document.querySelector('input')
searchButton.addEventListener('click', () => {
  searchData(searchBar.value)
})

async function searchData(location) {
  const data = await getData(location);
  updateDom(data)
}

searchData('cavite')


