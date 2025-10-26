import { createSlice, } from '@reduxjs/toolkit'
import type { PayloadAction, } from '@reduxjs/toolkit'
import { useAppDispatch, } from 'src/shared/store/store'


type State = Record<string, string[] | undefined>

type CatalogElement = { key: string, value: string[] }

const initialState: State = {}

export const catalogsSlice = createSlice({
  name: 'catalogs',
  initialState,
  reducers: {
    addCatalog: (state, action: PayloadAction<CatalogElement>) => {
      state[ action.payload.key ] = action.payload.value
    },
  },
})

// Action creators are generated for each case reducer function
const { addCatalog, } = catalogsSlice.actions


export const useAddCatalogToStore = () => {
  const dispatch = useAppDispatch()

  return { addCatalog: (payload: CatalogElement) => dispatch(addCatalog(payload)), }
}
