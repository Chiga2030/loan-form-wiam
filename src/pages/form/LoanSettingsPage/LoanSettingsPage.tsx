import { LoanSettingsForm, } from 'src/entities/forms/LoanSettingsForm/LoanSettingsForm'
import styles from './LoanSettingsPage.module.scss'
import { CollectLoanSettingsData, } from 'src/features/forms/CollectLoanSettingsData/CollectLoanSettingsData'
import { SuccessModalWindow, } from 'src/entities/SuccessModalWindow/SuccessModalWindow'


export function LoanSettingsPage () {
  return (
    <>
      <CollectLoanSettingsData className={ styles.form }>
        <LoanSettingsForm />
      </CollectLoanSettingsData>

      <SuccessModalWindow />
    </>
  )
}
