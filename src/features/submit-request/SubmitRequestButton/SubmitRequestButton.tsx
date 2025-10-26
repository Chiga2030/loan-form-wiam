import { useState, type JSX, } from 'react'
import { Button, Spinner, } from 'react-bootstrap'
import { fetchRequest, } from './api/fetchRequest'
import { useAppSelector, } from 'src/shared/store/store'
import { useOpenSuccessModal, } from 'src/entities/SuccessModalWindow/model/successModalSlice'


interface Props {
  onClick: () => void
}


export const SubmitRequestButton = ({
  onClick,
}: Props): JSX.Element => {
  const firstName = useAppSelector(store => store.personalData.firstName)
  const lastName = useAppSelector(store => store.personalData.lastName)

  const [ isLoading, setIsLoading, ] = useState(false)

  const { openModal, } = useOpenSuccessModal()

  const clickHandler = () => {
    setIsLoading(true)
    onClick()

    fetchRequest(firstName, lastName)
      .then(openModal)
      .finally(() => {
        setIsLoading(false)
      })
  }


  return (
    <Button
      className={ 'ms-auto' }
      type="submit"
      onClick={ clickHandler }
      disabled={ isLoading }
    >
      <span>Подать заявку </span> { isLoading && <Spinner size={ 'sm' } /> }
    </Button>
  )
}
