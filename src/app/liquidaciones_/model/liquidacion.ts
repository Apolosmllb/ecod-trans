export interface Liquidacion {
  id:                    number;
  fecha:                 Date;
  ruc:                   string;
  operativo?:             string,
  razon_social:          string;
  no_viajes:             number;
  tm:                    number;
  precio_tm:             number;
  subtotal:              number;
  igv:                   number;
  total:                 number;
  detraccion:            number;
  deposito_detraccion:   string;
  total_depositar:       number;
  tipo:                  string;
  serie:                 string;
  numero:                string;
  descuento_combustible: number;
  total_liquidacion:     number;
  abono:                 number;
  saldo:                 number;
  deuda_detraccion:      number;
  estado_factura:        string;
  facturacion_cliente:   string;
  numero_factura:        string;
  cuenta_bancaria:       string;

  esBalCliente?: number;
}
