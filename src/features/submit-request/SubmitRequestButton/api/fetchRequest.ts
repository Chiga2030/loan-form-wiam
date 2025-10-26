export const fetchRequest = (firstName: string, lastName: string) => {
  return fetch('https://dummyjson.com/products/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', },
    body: JSON.stringify({
      title: `${ firstName } ${ lastName }`,
    }),
  })
    .catch(error => {
      console.log(error.message)
    })
}
