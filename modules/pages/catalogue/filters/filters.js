const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);

export const initFilters = () => {
  const form = qs("#filters-form");
  const submitBtn = qs("#filters-submit");
  const cancelBtn = qs("#filters-cancel");
  const clearBtn = qs("#filters-clear");

  if (!form) return;

  // State object to hold all filter values
  let filtersState = {
    propertyType: "house",
    bedrooms: "any",
    bathrooms: "2",
    priceRange: {
      min: 850,
      max: 7400,
    },
    moreOptions: {
      fhaEligible: true,
      singleStory: false,
    },
    amenities: {
      favorites: ["amenity-ocean", "amenity-shower"],
      features: ["feature-washer", "feature-hottub"],
    },
  };

  // Get all filter values from form
  const getFormData = () => {
    const formData = new FormData(form);
    const data = {
      propertyType: formData.get("property-type") || "house",
      bedrooms: formData.get("bedrooms") || "any",
      bathrooms: formData.get("bathrooms") || "any",
      priceRange: {
        min: parseInt(form.dataset.priceMin) || 300,
        max: parseInt(form.dataset.priceMax) || 12000,
      },
      moreOptions: {
        fhaEligible: formData.get("fha-eligible") === "on",
        singleStory: formData.get("single-story") === "on",
      },
      amenities: {
        favorites: [],
        features: [],
      },
    };

    // Collect checked amenities (favorites)
    qsa('input[id^="amenity-"]:checked').forEach((input) => {
      data.amenities.favorites.push(input.id);
    });

    // Collect checked features
    qsa('input[id^="feature-"]:checked').forEach((input) => {
      data.amenities.features.push(input.id);
    });

    return data;
  };

  // Update state
  const updateState = () => {
    filtersState = getFormData();
  };

  // Initialize form with current state
  const initializeForm = () => {
    // Set property type
    const propertyTypeInput = qs(
      `input[name="property-type"][value="${filtersState.propertyType}"]`
    );
    if (propertyTypeInput) propertyTypeInput.checked = true;

    // Set bedrooms
    const bedroomsInput = qs(
      `input[name="bedrooms"][value="${filtersState.bedrooms}"]`
    );
    if (bedroomsInput) bedroomsInput.checked = true;

    // Set bathrooms
    const bathroomsInput = qs(
      `input[name="bathrooms"][value="${filtersState.bathrooms}"]`
    );
    if (bathroomsInput) bathroomsInput.checked = true;

    // Set price range in dataset
    form.dataset.priceMin = filtersState.priceRange.min;
    form.dataset.priceMax = filtersState.priceRange.max;

    // Set more options
    const fhaInput = qs("#fha-eligible");
    const singleStoryInput = qs("#single-story");
    if (fhaInput) fhaInput.checked = filtersState.moreOptions.fhaEligible;
    if (singleStoryInput)
      singleStoryInput.checked = filtersState.moreOptions.singleStory;

    // Set amenities
    filtersState.amenities.favorites.forEach((id) => {
      const input = qs(`#${id}`);
      if (input) input.checked = true;
    });

    filtersState.amenities.features.forEach((id) => {
      const input = qs(`#${id}`);
      if (input) input.checked = true;
    });
  };

  // Count active filters
  const countActiveFilters = () => {
    let count = 0;

    // Count non-default values
    if (filtersState.propertyType !== "house") count++;
    if (filtersState.bedrooms !== "any") count++;
    if (filtersState.bathrooms !== "any") count++;
    if (
      filtersState.priceRange.min !== 300 ||
      filtersState.priceRange.max !== 12000
    )
      count++;
    if (
      filtersState.moreOptions.fhaEligible ||
      filtersState.moreOptions.singleStory
    )
      count++;
    if (filtersState.amenities.favorites.length > 0) count++;
    if (filtersState.amenities.features.length > 0) count++;

    return count;
  };

  // Update clear button text
  const updateClearButton = () => {
    const count = countActiveFilters();
    if (clearBtn) {
      clearBtn.textContent = `Clear all filter (${count})`;
    }
  };

  // Clear all filters
  const clearAllFilters = () => {
    // Reset to defaults
    filtersState = {
      propertyType: "house",
      bedrooms: "any",
      bathrooms: "any",
      priceRange: {
        min: 300,
        max: 12000,
      },
      moreOptions: {
        fhaEligible: false,
        singleStory: false,
      },
      amenities: {
        favorites: [],
        features: [],
      },
    };

    // Reset form
    form.reset();

    // Reinitialize
    initializeForm();

    // Reset price filter if available
    if (window.priceFilterInstance) {
      window.priceFilterInstance.reset();
    }

    updateClearButton();
  };

  // Submit form - prepare data for API
  const submitFilters = (e) => {
    if (e) e.preventDefault();

    updateState();

    // Prepare data for backend
    const apiData = {
      property_type: filtersState.propertyType,
      bedrooms: filtersState.bedrooms === "any" ? null : filtersState.bedrooms,
      bathrooms:
        filtersState.bathrooms === "any" ? null : filtersState.bathrooms,
      price_min: filtersState.priceRange.min,
      price_max: filtersState.priceRange.max,
      fha_eligible: filtersState.moreOptions.fhaEligible,
      single_story: filtersState.moreOptions.singleStory,
      amenities: [
        ...filtersState.amenities.favorites,
        ...filtersState.amenities.features,
      ],
    };

    return apiData;
  };

  // Listen to all form changes
  const attachChangeListeners = () => {
    // Property type
    qsa('input[name="property-type"]').forEach((input) => {
      input.addEventListener("change", () => {
        filtersState.propertyType = input.value;
        updateClearButton();
      });
    });

    // Bedrooms
    qsa('input[name="bedrooms"]').forEach((input) => {
      input.addEventListener("change", () => {
        filtersState.bedrooms = input.value;
        updateClearButton();
      });
    });

    // Bathrooms
    qsa('input[name="bathrooms"]').forEach((input) => {
      input.addEventListener("change", () => {
        filtersState.bathrooms = input.value;
        updateClearButton();
      });
    });

    // More options toggles
    const fhaInput = qs("#fha-eligible");
    const singleStoryInput = qs("#single-story");

    if (fhaInput) {
      fhaInput.addEventListener("change", () => {
        filtersState.moreOptions.fhaEligible = fhaInput.checked;
        updateClearButton();
      });
    }

    if (singleStoryInput) {
      singleStoryInput.addEventListener("change", () => {
        filtersState.moreOptions.singleStory = singleStoryInput.checked;
        updateClearButton();
      });
    }

    // Amenities checkboxes
    qsa('input[id^="amenity-"], input[id^="feature-"]').forEach((input) => {
      input.addEventListener("change", () => {
        updateState();
        updateClearButton();
      });
    });
  };

  // Public API for price filter integration
  const updatePriceRange = (min, max) => {
    filtersState.priceRange.min = min;
    filtersState.priceRange.max = max;
    form.dataset.priceMin = min;
    form.dataset.priceMax = max;
    updateClearButton();
  };

  // Event listeners for buttons
  if (submitBtn) {
    submitBtn.addEventListener("click", submitFilters);
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", (e) => {
      e.preventDefault();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      clearAllFilters();
    });
  }

  // Form submit handler
  form.addEventListener("submit", submitFilters);

  // Initialize
  initializeForm();
  attachChangeListeners();
  updateClearButton();

  // Return public API
  return {
    getState: () => filtersState,
    setState: (newState) => {
      filtersState = { ...filtersState, ...newState };
      initializeForm();
      updateClearButton();
    },
    updatePriceRange,
    submit: submitFilters,
    clear: clearAllFilters,
    getFormData,
  };
};
