import { useRef, useState, type DetailedHTMLProps, type HtmlHTMLAttributes, type JSX, type ReactNode, } from 'react'
import { Button, Form, Stack, } from 'react-bootstrap'
import { useNavigate, } from 'react-router'
import { useUpdateAddressAndWorkData, type AddressAndWorkFormData, } from 'src/entities/forms/AddressAndWorkForm/model/addressAndWorkSlice'


const checkIsAddressAndWorkData = (formData: AddressAndWorkFormData | Record<string, FormDataEntryValue>): formData is AddressAndWorkFormData => {
  if ('address' in formData && 'work' in formData) {
    return true
  } return false
}


interface Props extends DetailedHTMLProps<HtmlHTMLAttributes<HTMLFormElement>, HTMLFormElement> {
  children?: ReactNode | ReactNode[]
}


export const CollectAddressAndWorkData = ({
  children,
  ...props
}: Props): JSX.Element => {
  const formRef = useRef<HTMLFormElement>(null)
  const [ validated, setValidated, ] = useState(false)
  const { updateAddressAndWorkData, } = useUpdateAddressAndWorkData()
  const navigate = useNavigate()

  const handleSubmit = (isForwardNext: boolean = true) => {
    const form = formRef.current
    if (!form) {
      return
    }

    setValidated(true)

    const data = new FormData(form)
    const values = Object.fromEntries(data.entries())


    if (checkIsAddressAndWorkData(values)) {
      updateAddressAndWorkData(values)
    }

    if (isForwardNext) {
      const isFormValid = form.checkValidity()

      if (isFormValid) {
        navigate('/loan-settings')
      }
    } else {
      navigate('/')
    }
  }


  return (
    <Form { ...props } noValidate validated={ validated } ref={ formRef } onSubmit={ event => {
      event.preventDefault()
    } }>
      { children }

      <Stack direction="horizontal" >
        <Button variant={ 'outline-secondary' } type="button" onClick={ () => handleSubmit(false) }>Назад</Button>
        <Button className={ 'ms-auto' } type="submit" onClick={ () => handleSubmit(true) }>Далее</Button>
      </Stack>
    </Form>
  )
}
