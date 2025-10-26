import { createSlice, } from '@reduxjs/toolkit'
import type { PayloadAction, } from '@reduxjs/toolkit'
import { useAppDispatch, } from 'src/shared/store/store'


export interface AddressAndWorkFormData {
  work: string
  address: string
}


type State = AddressAndWorkFormData

const initialState: State = {
  work: '',
  address: '',
}

export const addressAndWorkSlice = createSlice({
  name: 'addressAndWorkData',
  initialState,
  reducers: {
    updateData: (state, action: PayloadAction<Partial<State>>) => {
      return {
        ...state,
        ...action.payload,
      }
    },
  },
})

// Action creators are generated for each case reducer function
const { updateData, } = addressAndWorkSlice.actions


export const useUpdateAddressAndWorkData = () => {
  const dispatch = useAppDispatch()

  return { updateAddressAndWorkData: (payload: AddressAndWorkFormData) => dispatch(updateData(payload)), }
}
