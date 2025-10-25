import { configureStore, } from '@reduxjs/toolkit'
import { useDispatch, useSelector, } from 'react-redux'
import { personalDataSlice, } from 'src/entities/forms/PersonalDataForm/model/personalDataSlice'
import { catalogsSlice, } from '../hooks/useCatalog/model/catalogsSlice'

export const store = configureStore({
  reducer: {
    personalData: personalDataSlice.reducer,
    catalogs: catalogsSlice.reducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
