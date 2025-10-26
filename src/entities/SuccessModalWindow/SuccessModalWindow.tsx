import { type JSX, } from 'react'
import { Modal, } from 'react-bootstrap'
import { useAppSelector, } from 'src/shared/store/store'
import { useCloseSuccessModal, } from './model/successModalSlice'

export const SuccessModalWindow = (): JSX.Element => {
  const isOpen = useAppSelector(store => store.successModal.isOpen)

  const firstName = useAppSelector(store => store.personalData.firstName)
  const lastName = useAppSelector(store => store.personalData.lastName)
  const loanSum = useAppSelector(store => store.loanSettings.loanSum)
  const loanPeriod = useAppSelector(store => store.loanSettings.loanPeriod)

  const { closeModal, } = useCloseSuccessModal()

  return (
    <Modal show={ isOpen } onHide={ closeModal } centered>
      <Modal.Header closeButton>
        <Modal.Title>{ `Поздравляем, ${ lastName } ${ firstName }.` }</Modal.Title>
      </Modal.Header>
      <Modal.Body>{ `Вам одобрена сумма $${ loanSum } на ${ loanPeriod } дней` }</Modal.Body>
    </Modal >
  )
}
