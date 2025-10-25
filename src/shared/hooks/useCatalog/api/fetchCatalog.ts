const checkIsApiCatalogAnswer = (answer: string[] | unknown): answer is string[] => {
  if (Array.isArray(answer)) {
    if (typeof answer[ 0 ] === 'string' || answer[ 0 ] === undefined) {
      return true
    }
  } return false
}


export const fetchCatalog = async (uri: string) => {
  const result = await fetch(uri).then(res => res.json())


  if (checkIsApiCatalogAnswer(result)) {
    return result
  } return []
}
