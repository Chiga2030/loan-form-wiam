import { useState, type JSX, } from 'react'
import { Form, Stack, } from 'react-bootstrap'
import styles from './RangeInput.module.scss'


const format = (value: string, pattern: string) => {
  return pattern.replace('#', value)
}


interface Props {
  label: string
  defaultValue: string
  min: string
  max: string
  step: string
  pattern?: string
  name?: string
}


export const RangeInput = ({
  label,
  defaultValue,
  max,
  min,
  step,
  pattern = '#',
  ...props
}: Props): JSX.Element => {
  const [ currentValue, setCurrentValue, ] = useState(defaultValue)

  return (
    <Form.Group className="mb-3">
      <Form.Label>{ label }</Form.Label>
      <Stack gap={ 3 } direction={ 'horizontal' }>
        <Form.Range
          { ...props }
          className={ styles.input }
          defaultValue={ defaultValue }
          min={ min }
          max={ max }
          step={ step }
          onChange={ event => {
            setCurrentValue(event.target.value)
          } }
        />

        <span className={ `${ styles.currentValue } ms-auto` }>{ format(currentValue, pattern) }</span>
      </Stack >
    </Form.Group>
  )
}
