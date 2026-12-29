export async function requestJSON(url, option = {}) {
  try {
    const response = await fetch(url, option);
    if (!response.ok) {
      throw new Error(`Error in requestJSON ${response.status}`);
    }
    const data = response.status === 204 ? null : await response.json();
    console.log("Успешно:", url);
    return data;
  } catch (error) {
    console.log("Error in catch requestJSON", error);
    throw error;
  } finally {
    console.log("Запрос завершён:", url);
  }
}

export function loadJSON(file) {
  return requestJSON("./data/" + file);
}
