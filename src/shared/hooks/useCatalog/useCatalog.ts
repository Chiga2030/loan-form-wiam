import { useAppSelector, } from 'src/shared/store/store'
import { fetchCatalog, } from './api/fetchCatalog'
import { useAddCatalogToStore, } from './model/catalogsSlice'
import { useState, } from 'react'

const config = {
  work: 'https://dummyjson.com/products/category-list',
}


export const useCatalog = (catalogName: keyof typeof config) => {
  const [ isLoading, setIsLoading, ] = useState(false)
  const [ error, setError, ] = useState<string | null>(null)
  const catalog = useAppSelector(store => store.catalogs[ catalogName ])

  const { addCatalog, } = useAddCatalogToStore()

  if (!catalog && !isLoading) {
    setIsLoading(true)
    setError(null)
    fetchCatalog(config[ catalogName ])
      .then(data => {
        setIsLoading(false)
        addCatalog({
          key: catalogName,
          value: data,
        })
      })
      .catch((error: ReturnType<typeof Error>) => {
        setError(error.message)
        setIsLoading(false)
      })
  }


  return {
    data: catalog || [],
    isLoading,
    error,
  }
}
