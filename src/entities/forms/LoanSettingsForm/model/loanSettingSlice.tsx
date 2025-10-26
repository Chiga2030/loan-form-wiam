import { createSlice, } from '@reduxjs/toolkit'
import type { PayloadAction, } from '@reduxjs/toolkit'
import { useAppDispatch, } from 'src/shared/store/store'


export interface LoanSettingsFormData {
  loanSum: string
  loanPeriod: string
}


type State = LoanSettingsFormData

const initialState: State = {
  loanSum: '200',
  loanPeriod: '10',
}

export const loanSettingsSlice = createSlice({
  name: 'loanSettingsData',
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
const { updateData, } = loanSettingsSlice.actions


export const useUpdateLoanSettingsData = () => {
  const dispatch = useAppDispatch()

  return { updateLoanSettingsData: (payload: LoanSettingsFormData) => dispatch(updateData(payload)), }
}
