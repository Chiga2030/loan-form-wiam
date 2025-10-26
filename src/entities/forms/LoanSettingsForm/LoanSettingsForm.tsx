import { type JSX, } from 'react'
import { useAppSelector, } from 'src/shared/store/store'
import { RangeInput, } from 'src/shared/ui/inputs/RangeInput/RangeInput'


export const LoanSettingsForm = (): JSX.Element => {
  const loanSum = useAppSelector(store => store.loanSettings.loanSum)
  const loanPeriod = useAppSelector(store => store.loanSettings.loanPeriod)


  return (
    <>
      <RangeInput
        label={ 'Сумма займа' }
        defaultValue={ loanSum }
        max={ '1000' }
        min={ '200' }
        step={ '100' }
        pattern={ '$#' }
        name={ 'loanSum' }
      />

      <RangeInput
        label={ 'Срок займа' }
        defaultValue={ loanPeriod }
        max={ '30' }
        min={ '10' }
        step={ '1' }
        pattern={ '# дней' }
        name={ 'loanPeriod' }
      />
    </>
  )
}
