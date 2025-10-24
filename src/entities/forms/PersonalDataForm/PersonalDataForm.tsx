import type { JSX, } from 'react'
import { Button, Form, Stack, } from 'react-bootstrap'
import { useAppSelector, } from 'src/shared/store/store'
import { PhoneInput, } from 'src/shared/ui/inputs/PhoneInput/PhoneInput'


export const PersonalDataForm = (): JSX.Element => {
  const firstName = useAppSelector(store => store.personalData.firstName)
  const lastName = useAppSelector(store => store.personalData.lastName)
  const phone = useAppSelector(store => store.personalData.phone)
  const sex = useAppSelector(store => store.personalData.sex)
  return (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Телефон</Form.Label>
        <PhoneInput name={ 'phone' } defaultValue={ phone } />
        <Form.Control.Feedback type="invalid">
          Номер телефона слишком короткий
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Имя</Form.Label>
        <Form.Control name="firstName" type="text" required defaultValue={ firstName } />
        <Form.Control.Feedback type="invalid">
          Укажите имя
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Фамилия</Form.Label>
        <Form.Control name='lastName' type="text" required defaultValue={ lastName } />
        <Form.Control.Feedback type="invalid">
          Укажите фамилию
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Пол</Form.Label>
        <Form.Select name='sex' required defaultValue={ sex }>
          <option value="" hidden>---</option>
          <option value="male">Мужской</option>
          <option value="female">Женский</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          Укажите пол
        </Form.Control.Feedback>
      </Form.Group>

      <Stack direction="horizontal" >
        <Button className={ 'ms-auto' } type="submit">Далее</Button>
      </Stack>
    </>
  )
}
