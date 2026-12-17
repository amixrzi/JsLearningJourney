'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

const renderCountry = function (data, className = '') {
  const html = `
        <article class="country ${className}">
          <img class="country__img" src="${data.flags.svg}" />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)}</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
          </div>
        </article>
  `;

  countriesContainer.insertAdjacentHTML('beforeend', html);
  // countriesContainer.style.opacity = '1';
};

const renderError = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
  // countriesContainer.style.opacity = '1';
};

const getJSON = function (url, errorMsg = 'Something went wrong') {
  return fetch(url).then(response => {
    if (!response.ok) throw new Error(`${errorMsg} (${response.status})`);

    return response.json();
  });
};

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////
/* const getCountryData = function (country) {
  const request = new XMLHttpRequest();

  request.open('GET', `https://countries.dev/alpha/${country}`);
  request.send();
  request.addEventListener('load', function () {
    const data = JSON.parse(request.responseText);

    const html = `
        <article class="country">
          <img class="country__img" src="${data.flags.svg}" />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)}</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
          </div>
        </article>
  `;

    countriesContainer.insertAdjacentHTML('beforeend', html);
    countriesContainer.style.opacity = '1';
  });
};
getCountryData('pt');
getCountryData('no');
getCountryData('ir');
getCountryData('usa'); */

///////////////////////////////////////
// Welcome to Callback Hell

/* const getCountryAndNeighbour = function (country) {
  // AJAX call country 1
  const request = new XMLHttpRequest();
  request.open('GET', `https://countries.dev/alpha/${country}`);
  request.send();

  request.addEventListener('load', function () {
    const data = JSON.parse(request.responseText);
    console.log(data);

    // Render country 1
    renderCountry(data);

    // Get neighbour
    const neighbour = data.borders?.[0];

    if (!neighbour) return;

    const request2 = new XMLHttpRequest();
    request2.open('GET', `https://countries.dev/alpha/${neighbour}`);
    request2.send();
    request2.addEventListener('load', function () {
      const data2 = JSON.parse(request2.responseText);
      console.log(data2);
      renderCountry(data2, 'neighbour');
    });
  });
};

getCountryAndNeighbour('ir');

setTimeout(() => {
  console.log(`1 seconde passed`);
  setTimeout(() => {
    console.log(`2 seconde passed`);
    setTimeout(() => {
      console.log(`3 seconde passed`);
      setTimeout(() => {
        console.log(`4 seconde passed`);
      }, 1000);
    }, 1000);
  }, 100);
}, 1000);*/

///////////////////////////////////////
// Consuming Promises
// Chaining Promises
// Handling Rejected Promises
// Throwing Errors Manually

// const getCountryData = function (country) {
//   fetch(`https://countries.dev/alpha/${country}`)
//     .then(function (response) {
//       console.log(response);
//       return response.json();
//     })
//     .then(function (data) {
//       console.log(data);
//       renderCountry(data);
//     });
// };

// const getCountryData = function (country) {
//   // Country 1
//   fetch(`https://countries.dev/alpha/${country}`)
//     .then(response => response.json())
//     .then(data => {
//       renderCountry(data);
//       const neighbours = data.borders?.[0];
//       if (!neighbours) return;
//
//       // Country 2
//       return fetch(`https://countries.dev/alpha/${neighbours}`);
//     })
//     .then(response => response.json())
//     .then(data => renderCountry(data, 'neighbour'))
//     .catch(err => {
//       console.error(`${err} 💥💥💥`);
//       renderError(`Something went wrong 💥💥 ${err.message}. Try again`);
//     })
//     .finally(() => (countriesContainer.style.opacity = '1'));
// };
//
// btn.addEventListener('click', function () {
//   getCountryData('ir');
// });

const getCountryData = function (country) {
  // Country 1
  getJSON(`https://countries.dev/alpha/${country}`, 'Country not found')
    .then(data => {
      renderCountry(data);
      const neighbours = data.borders?.[0];
      if (!neighbours) throw new Error('NO neighbour found!');

      // Country 2
      return getJSON(
        `https://countries.dev/alpha/${neighbours}`,
        'Country not found',
      );
    })
    .then(data => renderCountry(data, 'neighbour'))
    .catch(err => {
      console.error(`${err} 💥💥💥`);
      renderError(`Something went wrong 💥💥 ${err.message}. Try again`);
    })
    .finally(() => (countriesContainer.style.opacity = '1'));
};

btn.addEventListener('click', function () {
  getCountryData('ir');
});

// getCountryData('mcidncos');
