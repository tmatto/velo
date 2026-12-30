import { test, expect } from '../support/fixtures'

/// AAA - Arrange, Act, Assert

test.describe('Configuração do Veículo', () => {
  test.beforeEach(async ({ app }) => {
    await app.configurator.open()
  })

  test('deve atualizar a imagem e manter o preço base ao trocar a cor do carro', async ({ app }) => {
    // Arrange
    await app.configurator.expectPrice('R$ 40.000,00')

    // Act
    await app.configurator.selectColor('Midnight Black')

    // Assert
    await app.configurator.expectPrice('R$ 40.000,00')
    await app.configurator.expectCarImageSrc('/src/assets/midnight-black-aero-wheels.png')
  })

  test('deve atualizar o preço e a imagem ao trocar as rodas e restaurar valores padrao', async ({ app }) => {
    // Arrange
    await app.configurator.expectPrice('R$ 40.000,00')

    // Act - Selecionar Sport Wheels (+ R$ 2.000)
    await app.configurator.selectWheels(/Sport Wheels/)

    // Assert
    await app.configurator.expectPrice('R$ 42.000,00')
    await app.configurator.expectCarImageSrc('/src/assets/glacier-blue-sport-wheels.png')

    // Act - Selecionar Aero Wheels novamente
    await app.configurator.selectWheels(/Aero Wheels/)

    // Assert
    await app.configurator.expectPrice('R$ 40.000,00')
    await app.configurator.expectCarImageSrc('/src/assets/glacier-blue-aero-wheels.png')
  })

  test('deve atualizar o preço ao adicionar e remover opcionais e persistir no checkout', async ({ app, page }) => {
    // Arrange
    await app.configurator.expectPrice('R$ 40.000,00')

    // Act - Marcar opcionais (+ R$ 5.500 e + R$ 5.000)
    await app.configurator.checkOptional(/Precision Park/)
    await app.configurator.expectPrice('R$ 45.500,00')

    await app.configurator.checkOptional(/Flux Capacitor/)
    await app.configurator.expectPrice('R$ 50.500,00')

    // Act - Desmarcar opcionais
    await app.configurator.uncheckOptional(/Precision Park/)
    await app.configurator.uncheckOptional(/Flux Capacitor/)
    await app.configurator.expectPrice('R$ 40.000,00')

    // Act - Avançar para o checkout
    await app.configurator.finishConfigurator()

    // Assert
    await expect(page).toHaveURL(/\/order$/)
    await expect(page.getByTestId('summary-total-price')).toHaveText('R$ 40.000,00')
  })
})
