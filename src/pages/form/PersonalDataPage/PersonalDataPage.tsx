import styles from './PersonalDataPage.module.scss'
import { CollectPersonalData, } from 'src/features/forms/CollectPersonalData/CollectPersonalData'
import { PersonalDataForm, } from 'src/entities/forms/PersonalDataForm/PersonalDataForm'


export function PersonalDataPage () {
  return (
    <CollectPersonalData className={ styles.form }>
      <PersonalDataForm />
    </CollectPersonalData>
  )
}
