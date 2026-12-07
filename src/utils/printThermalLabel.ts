/**
 * Utility to print 50mm x 25mm thermal barcode tracking labels for orders.
 */
export const printThermalLabel = (trackingCode: string, customerName?: string) => {
  if (!trackingCode || !trackingCode.trim()) return;

  const cleanCode = trackingCode.trim();

  const labelHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        @page {
          size: 50mm 25mm;
          margin: 0;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          width: 50mm;
          height: 25mm;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: Arial, sans-serif;
          padding: 2mm;
        }
        .brand {
          font-size: 9pt;
          font-weight: bold;
          margin-bottom: 1mm;
          letter-spacing: 1px;
        }
        .barcode-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        svg {
          width: 44mm;
          height: 12mm;
        }
        .tracking-text {
          font-size: 10pt;
          margin-top: 0.5mm;
          letter-spacing: 1.5px;
        }
      </style>
    </head>
    <body>
      <div class="brand">Petal Pink</div>
      <div class="barcode-area">
        <svg id="barcode"></svg>
        <div class="tracking-text">${cleanCode}</div>
      </div>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jsbarcode/3.11.6/JsBarcode.all.min.js"></script>
      <script>
        JsBarcode("#barcode", "${cleanCode}", {
          format: "CODE128",
          width: 2,
          height: 40,
          displayValue: false,
          margin: 0,
        });
        window.onload = () => {
          setTimeout(() => {
            window.print();
            window.onafterprint = () => window.close();
          }, 300);
        };
      </script>
    </body>
    </html>
  `;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.top = '-9999px';
  iframe.style.left = '-9999px';
  iframe.style.width = '50mm';
  iframe.style.height = '25mm';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) return;
  doc.open();
  doc.write(labelHtml);
  doc.close();

  // Cleanup after printing
  iframe.onload = () => {
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 5000);
  };
};
