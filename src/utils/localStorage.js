export function loadStoredArray(key, fallback, isValidItem) {
  try {
    const savedValue = localStorage.getItem(key);
    if (!savedValue) {
      return fallback;
    }

    const parsedValue = JSON.parse(savedValue);
    if (!Array.isArray(parsedValue)) {
      console.error(`Saved ${key} data was not a list.`);
      return fallback;
    }

    const validItems = parsedValue.filter(isValidItem);
    if (validItems.length !== parsedValue.length) {
      console.error(`Invalid entries in ${key} were ignored.`);
    }
    return validItems;
  } catch (error) {
    console.error(`Could not read saved ${key} data.`, error);
    return fallback;
  }
}

export function loadStoredText(key, fallback = "") {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (error) {
    console.error(`Could not read saved ${key} value.`, error);
    return fallback;
  }
}

export function saveStoredValue(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Could not save ${key}.`, error);
    return false;
  }
}

export function removeStoredValue(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Could not remove ${key}.`, error);
    return false;
  }
}
