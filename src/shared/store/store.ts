import { configureStore, } from '@reduxjs/toolkit'
import { useDispatch, useSelector, } from 'react-redux'
import { personalDataSlice, } from 'src/entities/forms/PersonalDataForm/model/personalDataSlice'
import { catalogsSlice, } from '../hooks/useCatalog/model/catalogsSlice'
import { addressAndWorkSlice, } from 'src/entities/forms/AddressAndWorkForm/model/addressAndWorkSlice'
import { loanSettingsSlice, } from 'src/entities/forms/LoanSettingsForm/model/loanSettingSlice'
import { successModalSlice, } from 'src/entities/SuccessModalWindow/model/successModalSlice'

export const store = configureStore({
  reducer: {
    personalData: personalDataSlice.reducer,
    addressAndWork: addressAndWorkSlice.reducer,
    loanSettings: loanSettingsSlice.reducer,
    catalogs: catalogsSlice.reducer,
    successModal: successModalSlice.reducer,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
