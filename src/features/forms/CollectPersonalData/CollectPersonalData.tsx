import { useState, type DetailedHTMLProps, type FormEventHandler, type HtmlHTMLAttributes, type JSX, type ReactNode, } from 'react'
import { Button, Form, Stack, } from 'react-bootstrap'
import { useNavigate, } from 'react-router'
import { useUpdatePersonalData, type PersonalDataFormData, } from 'src/entities/forms/PersonalDataForm/model/personalDataSlice'


const checkIsPersonalFormData = (formData: PersonalDataFormData | Record<string, FormDataEntryValue>): formData is PersonalDataFormData => {
  if ('phone' in formData && 'firstName' in formData && 'lastName' in formData && 'sex' in formData) {
    return true
  } return false
}


interface Props extends DetailedHTMLProps<HtmlHTMLAttributes<HTMLFormElement>, HTMLFormElement> {
  children?: ReactNode | ReactNode[]
}


export const CollectPersonalData = ({
  children,
  ...props
}: Props): JSX.Element => {
  const [ validated, setValidated, ] = useState(false)
  const { updatePersonalData, } = useUpdatePersonalData()
  const navigate = useNavigate()

  const handleSubmit: FormEventHandler<HTMLFormElement> = event => {
    event.preventDefault()
    event.stopPropagation()

    const form = event.currentTarget
    setValidated(true)

    const data = new FormData(form)
    const values = Object.fromEntries(data.entries())


    setTimeout(() => {
      /** Дополнительная валидация длинны номера телефона */
      const input = form.querySelector("[name='phone']") as HTMLFormElement
      if (input.value.length < 18) {
        input.setCustomValidity(' ')
        input.reportValidity()
      }
    }, 0)


    if (checkIsPersonalFormData(values)) {
      updatePersonalData(values)
    }

    const isFormValid = form.checkValidity()

    if (isFormValid) {
      navigate('/address-and-work')
    }
  }


  return (
    <Form { ...props } noValidate validated={ validated } onSubmit={ handleSubmit } method={ 'POST' }>
      { children }

      <Stack direction="horizontal" >
        <Button className={ 'ms-auto' } type="submit">Далее</Button>
      </Stack>
    </Form>
  )
}
