import { AddressAndWorkForm, } from 'src/entities/forms/AddressAndWorkForm/AddressAndWorkForm'
import styles from './AddressAndWorkPage.module.scss'
import { CollectAddressAndWorkData, } from 'src/features/forms/CollectAddressAndWorkData/CollectAddressAndWorkData'


export function AddressAndWorkPage () {
  return (
    <CollectAddressAndWorkData className={ styles.form }>
      <AddressAndWorkForm />
    </CollectAddressAndWorkData>
  )
}
