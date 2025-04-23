export const formingRuleTitle = ({ keyword, condition, message_len }) => {
  let signCondition = ''
  
  switch (condition) {
    case 'Меньше или равно' :
      signCondition = '<='
      break
    case 'Больше или равно':
      signCondition = '>='
      break
    case 'Строго больше':
      signCondition = '>'
      break
    default:
      signCondition = '<'
      break
  }
  
  return (
    `Содержит сообщение "${keyword}" и Кол-во символов ${signCondition} ${message_len}`
  )
}
export const checkErrorEmptyFields = (formErrors) => (
	Object.values(formErrors).some((value) => {
    switch (typeof value) {
      case 'object':
        return (
          Boolean(Object.keys(value).length === 1) &&
				  Boolean(value.hasOwnProperty(''))
        )
      default:
        return value === ''
    }
  })
)
export const checkMutationFields = (defaultData, currentData) => {
	const changedFields = {}
	
	for (const key in currentData) {
		if (!defaultData.hasOwnProperty(key)) {
      if (key === '') continue
      changedFields[key] = currentData[key] // change key, don't change value
    }
		
		const defaultValue = defaultData[key]
		const currentValue = currentData[key]
		
		const bothAreObjects =
			typeof defaultValue === 'object' &&
			typeof currentValue === 'object' &&
			defaultValue !== null &&
			currentValue !== null
		
		if (bothAreObjects) {
			const nestedChanges = checkMutationFields(defaultValue, currentValue)
			
			if (Object.keys(nestedChanges).length) {
				changedFields[key] = nestedChanges
			}
		} else {
			if (defaultValue !== currentValue) {
				changedFields[key] = currentValue
			}
		}
	}
	
	return changedFields
}
export const dataSelectConditions = [
  { id: 0, channel_type: 'Меньше или равно' },
  { id: 1, channel_type: 'Больше или равно' },
  { id: 3, channel_type: 'Строго больше' },
  { id: 4, channel_type: 'Строго меньше' },
]
