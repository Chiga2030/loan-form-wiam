import { createSlice, } from '@reduxjs/toolkit'
import { useAppDispatch, } from 'src/shared/store/store'


type State = {
  isOpen: boolean
}

const initialState: State = {
  isOpen: false,
}

export const successModalSlice = createSlice({
  name: 'successModal',
  initialState,
  reducers: {
    open: state => {
      state.isOpen = true
    },

    close: state => {
      state.isOpen = false
    },
  },
})

// Action creators are generated for each case reducer function
const { open, close, } = successModalSlice.actions


export const useOpenSuccessModal = () => {
  const dispatch = useAppDispatch()

  return { openModal: () => dispatch(open()), }
}

export const useCloseSuccessModal = () => {
  const dispatch = useAppDispatch()

  return { closeModal: () => dispatch(close()), }
}
