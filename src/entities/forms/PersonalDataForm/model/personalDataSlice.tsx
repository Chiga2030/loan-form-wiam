import { createSlice, } from '@reduxjs/toolkit'
import type { PayloadAction, } from '@reduxjs/toolkit'
import { useAppDispatch, } from 'src/shared/store/store'


export interface PersonalDataFormData {
  phone: string
  firstName: string
  lastName: string
  sex: string
}


type State = PersonalDataFormData

const initialState: State = {
  firstName: '',
  lastName: '',
  phone: '',
  sex: '',
}

export const personalDataSlice = createSlice({
  name: 'personalData',
  initialState,
  reducers: {
    updatePersonalData: (state, action: PayloadAction<Partial<State>>) => {
      return {
        ...state,
        ...action.payload,
      }
    },


    cleanPersonalData: state => {
      return {
        ...state,
        ...initialState,
      }
    },
  },
})

// Action creators are generated for each case reducer function
const { updatePersonalData, cleanPersonalData, } = personalDataSlice.actions


export const useUpdatePersonalData = () => {
  const dispatch = useAppDispatch()

  return { updatePersonalData: (payload: PersonalDataFormData) => dispatch(updatePersonalData(payload)), }
}
