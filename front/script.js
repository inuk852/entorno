const btn = document.getElementById('btnConfig')
const resultado = document.getElementById('resultado')

btn.addEventListener('click', async () => {
  try {
    const response = await fetch('http://localhost:3000/api/config')
    const data = await response.json()

    resultado.textContent = JSON.stringify(data, null, 2)
  } catch (error) {
    resultado.textContent = 'Error al obtener la configuración'
    console.error(error)
  }
})
