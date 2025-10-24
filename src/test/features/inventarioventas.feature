Feature: Como usuario quiero administrar mi inventario dentro de mi aplicativo

Scenario: Validar consulta exitosa de inventario de ventas
    Given La API consumida por el usuario es "https://petstore.swagger.io/v2"
    When el usuario ejecuta la consulta de inventario de ventas
    Then el usuario puede ver correctamente el inventario de ventas