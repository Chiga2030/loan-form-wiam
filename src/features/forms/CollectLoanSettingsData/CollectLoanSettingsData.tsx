import { useRef, type DetailedHTMLProps, type HtmlHTMLAttributes, type JSX, type ReactNode, } from 'react'
import { Button, Form, Stack, } from 'react-bootstrap'
import { useNavigate, } from 'react-router'
import { useUpdateLoanSettingsData, type LoanSettingsFormData, } from 'src/entities/forms/LoanSettingsForm/model/loanSettingSlice'
import { SubmitRequestButton, } from 'src/features/submit-request/SubmitRequestButton/SubmitRequestButton'


const checkIsLoanSettingsData = (formData: LoanSettingsFormData | Record<string, FormDataEntryValue>): formData is LoanSettingsFormData => {
  if ('loanSum' in formData && 'loanPeriod' in formData) {
    return true
  } return false
}


interface Props extends DetailedHTMLProps<HtmlHTMLAttributes<HTMLFormElement>, HTMLFormElement> {
  children?: ReactNode | ReactNode[]
}


export const CollectLoanSettingsData = ({
  children,
  ...props
}: Props): JSX.Element => {
  const formRef = useRef<HTMLFormElement>(null)
  const { updateLoanSettingsData, } = useUpdateLoanSettingsData()
  const navigate = useNavigate()

  const handleSubmit = (isForwardNext: boolean = true) => {
    const form = formRef.current
    if (!form) {
      return
    }

    const data = new FormData(form)
    const values = Object.fromEntries(data.entries())


    if (checkIsLoanSettingsData(values)) {
      updateLoanSettingsData(values)
    }

    if (isForwardNext) {
      const isFormValid = form.checkValidity()

      if (isFormValid) {
        navigate('/loan-settings')
      }
    } else {
      navigate('/address-and-work')
    }
  }


  return (
    <Form { ...props } noValidate ref={ formRef } onSubmit={ event => {
      event.preventDefault()
    } }>
      { children }

      <Stack direction="horizontal" >
        <Button variant={ 'outline-secondary' } type="button" onClick={ () => handleSubmit(false) }>Назад</Button>
        <SubmitRequestButton onClick={ () => handleSubmit(true) } />
      </Stack>
    </Form>
  )
}
