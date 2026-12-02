export const validarObjectId = (req, res, next) => {
  const { id } = req.params
  const isValidHex = /^[0-9a-fA-F]{24}$/.test(id)

  if (!isValidHex) {
    return res.status(400).json({
      type: 'VALIDATION_ERROR',
      message: 'ID inválido (deve conter 24 caracteres hexadecimais).'
    })
  }

  next()
}
