export const request = async (route: string, authToken?: string) => {
  const response = await fetch(
    `https://api.cashewnut.com/rest/${route}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.CASHEWNUT_API_KEY}`
      },
    }
  )

  const json = await response.json()
  return json.data
}
