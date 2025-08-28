
const API_URL = 'https://script.google.com/macros/s/AKfycbz7PKeZ2VJFn3IXsWRf5HuIuqbTt9Bkb2-tl2-hosTmfz21e1UVVFy2T6Y1VOn10-1c/exec'; // Замените на ваш URL

let allData = []; // Здесь будем хранить все данные с листа
const bankSelect = document.getElementById('bank-select');
const categorySelect = document.getElementById('category-select');
const parameterSelect = document.getElementById('parameter-select');
const searchBtn = document.getElementById('search-btn');
const resultsTableBody = document.querySelector('#results-table tbody');

// Функция для загрузки данных из Google Apps Script
async function loadData() {
    try {
        const response = await fetch(API_URL + '?endpoint=getData'); // Мы немного изменим Apps Script ниже
        allData = await response.json();
        populateDropdowns();
        console.log('Данные успешно загружены!');
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        alert('Не удалось загрузить данные. Проверьте консоль для подробностей.');
    }
}

// Функция для заполнения выпадающих списков уникальными значениями
function populateDropdowns() {
    const banks = [...new Set(allData.map(item => item.bank))].filter(bank => bank);
    const categories = [...new Set(allData.map(item => item.category))].filter(cat => cat);
    const parameters = [...new Set(allData.map(item => item.parameter))].filter(param => param);

    banks.forEach(bank => {
        const option = new Option(bank, bank);
        bankSelect.add(option);
    });

    categories.forEach(cat => {
        const option = new Option(cat, cat);
        categorySelect.add(option);
    });

    parameters.forEach(param => {
        const option = new Option(param, param);
        parameterSelect.add(option);
    });
}

// Функция для выполнения поиска и отображения результатов
function performSearch() {
    const selectedBank = bankSelect.value;
    const selectedCategory = categorySelect.value;
    const selectedParameter = parameterSelect.value;

    // Фильтруем данные по выбранным критериям
    const filteredData = allData.filter(item => {
        return (!selectedBank || item.bank === selectedBank) &&
               (!selectedCategory || item.category === selectedCategory) &&
               (!selectedParameter || item.parameter === selectedParameter);
    });

    displayResults(filteredData);
}

// Функция для отображения результатов в таблице
function displayResults(data) {
    resultsTableBody.innerHTML = ''; // Очищаем предыдущие результаты

    if (data.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="6" style="text-align: center;">По вашему запросу ничего не найдено.</td>`;
        resultsTableBody.appendChild(row);
        return;
    }

    data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.bank || ''}</td>
            <td>${item.category || ''}</td>
            <td>${item.parameter || ''}</td>
            <td>${item.value || ''}</td>
            <td>${item.note || ''}</td>
            <td>${item.conditions || ''}</td>
        `;
        resultsTableBody.appendChild(row);
    });
}

// Обновляем Apps Script для обработки параметра
// Вернитесь в apps script и ЗАМЕНИТЕ функцию doGet на эту:
/*
function doGet(e) {
  if (e.parameter.endpoint === 'getData') {
    return getSheetData();
  }
  // Если endpoint не указан или другой, возвращаем HTML-страницу
  return HtmlService.createHtmlOutputFromFile('Index');
}
*/

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadData(); // Загружаем данные при старте
    searchBtn.addEventListener('click', performSearch); // Назначаем кнопке обработчик
});