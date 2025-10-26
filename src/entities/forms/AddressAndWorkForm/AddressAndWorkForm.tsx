import { type JSX, } from 'react'
import { Form, } from 'react-bootstrap'
import { useCatalog, } from 'src/shared/hooks/useCatalog/useCatalog'
import { useAppSelector, } from 'src/shared/store/store'
import { ClientComponent, } from 'src/shared/ui/ClientComponent/ClientComponent'


export const AddressAndWorkForm = (): JSX.Element => {
  const { data: workCatalog, } = useCatalog('work')

  const work = useAppSelector(store => store.addressAndWork.work)
  const address = useAppSelector(store => store.addressAndWork.address)
  return (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Место работы</Form.Label>
        <Form.Select name='work' required defaultValue={ work }>
          <option value="" hidden>---</option>
          <ClientComponent>
            { workCatalog.map(item => (
              <option value={ item } key={ item } selected={ item === work }>{ item }</option>
            )) }
          </ClientComponent>
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          Укажите место работы
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Адрес проживания</Form.Label>
        <Form.Control name='address' type="text" required defaultValue={ address } />
        <Form.Control.Feedback type="invalid">
          Укажите адрес проживания
        </Form.Control.Feedback>
      </Form.Group>
    </>
  )
}
