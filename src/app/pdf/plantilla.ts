import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import { Venta } from '../models/venta';
import { SELLO_IMG_BASE64 } from '../../assets/base64/sello'; // ⚡ Importamos el base64

(pdfMake as any).vfs = (pdfFonts as any).vfs;

export class PlantillaPdf {
  static generarVentaPDF(venta: Venta): void {
    const docDefinition: any = {
      content: [
        {
          columns: [
            {
              image: SELLO_IMG_BASE64,
              fit: [50, 50],
              margin: [0, 0, 10, 0] // separa el logo del texto
            },
            {
              text: ' RestauranteApp',
              style: 'header',
              alignment: 'left',
              margin: [0, 10, 0, 0] // lo baja un poco para que quede alineado
            }
          ],
          margin: [0, 0, 0, 20] // margen debajo del bloque
        },

        { text: `Ticket de Venta #${venta.id}`, style: 'subheader' },
        {
          columns: [
            { text: `Fecha: ${new Date(venta.fechaHora).toLocaleString()}` },
            { text: `Mesa: ${venta.numeroMesa}`, alignment: 'right' }
          ],
          margin: [0, 5, 0, 5]
        },
        { text: `Usuario: ${venta.usuarioId}`, margin: [0, 0, 0, 5] },
        { text: `Estado: ${venta.estado}`, margin: [0, 0, 0, 10] },

        { text: 'Detalles de la venta', style: 'subheader' },

        {
          table: {
            headerRows: 1,
            widths: ['*', 'auto', 'auto', 'auto'],
            body: [
              [
                { text: 'Producto', style: 'tableHeader' },
                { text: 'Cantidad', style: 'tableHeader' },
                { text: 'Precio Unitario', style: 'tableHeader' },
                { text: 'Subtotal', style: 'tableHeader' }
              ],
              ...venta.detalles.map(d => [
                `Producto #${d.productoId}`,
                d.cantidad,
                d.precioUnitario.toFixed(2) + ' €',
                d.subtotal.toFixed(2) + ' €'
              ]),
              [
                { text: 'TOTAL', colSpan: 3, alignment: 'right', bold: true }, {}, {},
                { text: venta.total.toFixed(2) + ' €', bold: true }
              ]
            ]
          },
          layout: {
            fillColor: (rowIndex: number) => rowIndex === 0 ? '#eeeeee' : null,
            hLineWidth: () => 0.5,
            vLineWidth: () => 0.5,
            hLineColor: () => '#cccccc',
            vLineColor: () => '#cccccc',
            paddingLeft: () => 5,
            paddingRight: () => 5,
            paddingTop: () => 3,
            paddingBottom: () => 3
          },
          margin: [0, 10, 0, 0]
        }
      ],
      styles: {
        header: { fontSize: 20, bold: true, color: '#2a2a2a' },
        subheader: { fontSize: 14, bold: true, margin: [0, 10, 0, 5], color: '#2a2a2a' },
        tableHeader: { bold: true, fontSize: 12, color: '#000' }
      },
      defaultStyle: {
        fontSize: 11
      }
    };

    (pdfMake as any).createPdf(docDefinition).open();
  }
}
