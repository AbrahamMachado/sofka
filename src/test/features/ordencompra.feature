Feature: Como usuario quiero administrar mis ordenes de compra dentro de mi aplicativo para un mejor manejo de mi inventario

  Scenario: Validar consulta exitosa de una orden de compra
    Given La API consumida por el usuario es "https://petstore.swagger.io/v2"
    When el usuario consulta las mascotas disponibles
    And el usuario crea la orden de compra
    Then el usuario puede consultar la orden de compra realizada

  Scenario: Validar eliminación exitosa de una orden de compra
    Given La API consumida por el usuario es "https://petstore.swagger.io/v2"
    When el usuario consulta las mascotas disponibles
    And el usuario crea la orden de compra
    Then el usuario puede eliminar la orden de compra creada