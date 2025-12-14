const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);

// Places data
const PLACES_DATA = [
  {
    id: 1,
    title: "A Stylish Apt, 5 min walk to Queen Victoria Market",
    description: "Entire loft in central business district",
    price: "$540",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600",
    rating: 4.8,
    reviews: 44,
    location: "Melbourne VIC",
    beds: 1,
    hasWifi: true,
  },
  {
    id: 2,
    title: "Luxury Hotel with Ocean View",
    description: "5-star hotel in beachfront location",
    price: "$850",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    rating: 4.9,
    reviews: 127,
    location: "Gold Coast QLD",
    beds: 2,
    hasWifi: true,
  },
  {
    id: 3,
    title: "Cozy Mountain Cabin Retreat",
    description: "Rustic cabin in the mountains",
    price: "$320",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600",
    rating: 4.6,
    reviews: 89,
    location: "Blue Mountains NSW",
    beds: 1,
    hasWifi: false,
  },
  {
    id: 4,
    title: "Modern Apartment in City Center",
    description: "Contemporary studio with city views",
    price: "$680",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
    rating: 4.7,
    reviews: 56,
    location: "Sydney NSW",
    beds: 1,
    hasWifi: true,
  },
  {
    id: 5,
    title: "Beachfront Villa Paradise",
    description: "Spacious villa steps from the beach",
    price: "$1,200",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600",
    rating: 5.0,
    reviews: 201,
    location: "Byron Bay NSW",
    beds: 3,
    hasWifi: true,
  },
  {
    id: 6,
    title: "Charming Countryside Cottage",
    description: "Peaceful retreat in wine country",
    price: "$420",
    currency: "AUD total",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600",
    rating: 4.5,
    reviews: 73,
    location: "Yarra Valley VIC",
    beds: 2,
    hasWifi: true,
  },
];

/**
 * Renders a single card view item
 */
const renderCardItem = (place) => {
  const fullPrice = `${place.price} ${place.currency}`;

  return `
    <a href="#" class="group overflow-hidden shadow-lg dark:shadow-gray-900/50 rounded-2xl hover:shadow-xl dark:hover:shadow-gray-900/70 transition-shadow bg-white dark:bg-gray-800 dark:border dark:border-gray-700" data-place-id="${place.id}">
      <img src="${place.image}" alt="${place.title}" class="aspect-[7/4] w-full object-cover" />
      
      <div class="p-4">
        <div class="w-full flex justify-between items-center relative">
          <div>
            <span class="text-2xl font-semibold text-gray-900 dark:text-gray-100">${place.price}</span>
            <span class="text-lg font-normal text-gray-600 dark:text-gray-400 ml-1">${place.currency}</span>
          </div>
          <button
            class="favorite-btn absolute right-0 transition-all duration-200 hover:opacity-70 cursor-pointer"
            data-place-id="${place.id}"
            data-place-title="${place.title}"
            data-place-description="${place.description}"
            data-place-price="${fullPrice}"
            data-place-image="${place.image}"
          >
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </button>
        </div>

        <div class="mt-3">
          <p class="text-base font-medium text-gray-600 dark:text-gray-400">${place.description}</p>
          <h3 class="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">${place.title}</h3>
        </div>
      </div>
    </a>
  `;
};

/**
 * Renders star rating for list view
 */
const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  let starsHTML = "";

  for (let i = 0; i < 5; i++) {
    const fillClass =
      i < fullStars
        ? "fill-gray-900 dark:fill-gray-100"
        : "fill-gray-300 dark:fill-gray-600";
    starsHTML += `
      <svg class="h-5 w-5 ${fillClass}" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    `;
  }

  return starsHTML;
};

/**
 * Renders a single list view item
 */
const renderListItem = (place) => {
  const fullPrice = `${place.price} ${place.currency}`;
  const starsHTML = renderStars(place.rating);
  const bedsText = place.beds === 1 ? "1 bed" : `${place.beds} beds`;

  return `
    <a href="#" class="group flex overflow-hidden rounded-xl shadow-md dark:shadow-gray-900/50 shadow-transparent transition-shadow hover:shadow-black/10 dark:hover:shadow-gray-900/70 bg-white dark:bg-gray-800 dark:border dark:border-gray-700" data-place-id="${
      place.id
    }">
      <img src="${place.image}" alt="${
    place.title
  }" class="w-60 object-cover flex-shrink-0 rounded-xl" />
      
      <div class="relative flex flex-1 flex-col justify-between p-4">
        <button
          class="favorite-btn absolute right-4 top-4 transition-all duration-200 hover:opacity-70 cursor-pointer"
          data-place-id="${place.id}"
          data-place-title="${place.title}"
          data-place-description="${place.description}"
          data-place-price="${fullPrice}"
          data-place-image="${place.image}"
        >
          <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </button>

        <div>
          <div class="mb-4">
            <p class="text-base font-medium text-gray-600 dark:text-gray-400">${
              place.description
            }</p>
            <h3 class="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">${
              place.title
            }</h3>
          </div>

          <div class="flex items-center gap-2">
            <div class="flex items-center gap-0.5">
              ${starsHTML}
            </div>
            <span class="text-md font-bold text-gray-900 dark:text-gray-100">${
              place.rating
            }</span>
            <span class="text-md font-normal text-gray-500 dark:text-gray-400">${
              place.reviews
            } reviews</span>
          </div>

          <div class="w-full justify-between mt-4 flex items-end">
            <div class="flex items-center gap-6 text-md font-semibold text-gray-700 dark:text-gray-300">
              <div class="flex items-center gap-2">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3a7 7 0 0 0-7 7c0 2.862 1.782 5.623 3.738 7.762A26.158 26.158 0 0 0 12 20.758a26.14 26.14 0 0 0 3.262-2.994C17.218 15.623 19 12.863 19 10a7 7 0 0 0-7-7Zm0 20.214l-.567-.39l-.003-.002l-.006-.005l-.02-.014l-.075-.053a25.34 25.34 0 0 1-1.214-.94a28.157 28.157 0 0 1-2.853-2.698C5.218 16.876 3 13.637 3 10a9 9 0 0 1 18 0c0 3.637-2.218 6.877-4.262 9.112a28.145 28.145 0 0 1-3.796 3.44a16.794 16.794 0 0 1-.345.251l-.021.014l-.006.005l-.002.001l-.568.39ZM12 8a2 2 0 1 0 0 4a2 2 0 0 0 0-4Zm-4 2a4 4 0 1 1 8 0a4 4 0 0 1-8 0Z" />
                </svg>
                <span>${place.location}</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-6 w-6 stroke-current" viewBox="0 0 24 24" fill="none">
                  <path d="M2 12.2039C2 9.91549 2 8.77128 2.5192 7.82274C3.0384 6.87421 3.98695 6.28551 5.88403 5.10813L7.88403 3.86687C9.88939 2.62229 10.8921 2 12 2C13.1079 2 14.1106 2.62229 16.116 3.86687L18.116 5.10812C20.0131 6.28551 20.9616 6.87421 21.4808 7.82274C22 8.77128 22 9.91549 22 12.2039V13.725C22 17.6258 22 19.5763 20.8284 20.7881C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.7881C2 19.5763 2 17.6258 2 13.725V12.2039Z" stroke="currentColor" stroke-width="1.5" />
                  <path d="M9 16C9.85038 16.6303 10.8846 17 12 17C13.1154 17 14.1496 16.6303 15 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
                <span>${bedsText}</span>
              </div>
              ${
                place.hasWifi
                  ? `
              <div class="flex items-center gap-2">
                <svg class="h-6 w-6 stroke-current" fill="none" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
                <span>Wi-Fi</span>
              </div>
              `
                  : ""
              }
            </div>
            <div>
              <span class="text-2xl font-semibold text-gray-900 dark:text-gray-100">${
                place.price
              }</span>
              <span class="text-lg font-normal text-gray-600 dark:text-gray-400 ml-1">${
                place.currency
              }</span>
            </div>
          </div>
        </div>
      </div>
    </a>
    <hr class="my-5 border-gray-200 dark:border-gray-700" />
  `;
};

/**
 * Renders places based on view mode
 */
export const renderPlaces = (places = PLACES_DATA, view = "card") => {
  const cardView = qs("#card-view");
  const listView = qs("#list-view");

  if (!cardView || !listView) return;

  if (view === "card") {
    const cardsHTML = places.map((place) => renderCardItem(place)).join("");
    cardView.innerHTML = cardsHTML;
  } else if (view === "list") {
    const listHTML = places.map((place) => renderListItem(place)).join("");
    listView.innerHTML = listHTML;
  }

  // Dispatch custom event to notify other modules (e.g., favorites)
  document.dispatchEvent(
    new CustomEvent("placesRendered", {
      detail: { places, view },
    })
  );
};

/**
 * Gets current places data (for external use)
 */
export const getPlaces = () => PLACES_DATA;

/**
 * Initializes the render module
 */
export const initRender = () => {
  // Initial render in card view
  renderPlaces(PLACES_DATA, "card");

  return {
    renderPlaces,
    getPlaces,
  };
};
