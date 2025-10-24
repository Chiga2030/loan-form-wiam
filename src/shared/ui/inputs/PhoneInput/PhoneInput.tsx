import { Form, } from 'react-bootstrap'
import { InputMask, } from 'react-tiny-mask'

export const PhoneInput = ({ ...props }) => {
  return <InputMask { ...props } mask="+# (###) ###-##-##" component={ ({ ...props }) => <Form.Control { ...props } type="tel" required /> } />
}
