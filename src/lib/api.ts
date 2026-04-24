type SubmitContactFormInput = {
  name: string
  phone: string
}

type SubmitContactFormResponse = {
  ok: true
  id: number
}

export async function submitContactForm(
  data: SubmitContactFormInput,
): Promise<SubmitContactFormResponse> {
  const response = await fetch('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to submit contact form')
  }

  return (await response.json()) as SubmitContactFormResponse
}

