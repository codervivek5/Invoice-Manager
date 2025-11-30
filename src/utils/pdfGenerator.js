import jsPDF from 'jspdf';

export const generateInvoicePDF = (invoice) => {
    const doc = new jsPDF();

    // Add Company Logo/Name
    doc.setFontSize(20);
    doc.text('InvoiceMgr', 20, 20);

    // Add Invoice Details
    doc.setFontSize(12);
    doc.text(`Invoice #: ${invoice.invoiceNumber}`, 20, 40);
    doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 20, 50);
    doc.text(`Status: ${invoice.status}`, 20, 60);

    // Add Client Details
    doc.text(`Bill To:`, 140, 40);
    doc.text(`${invoice.clientName}`, 140, 50);

    // Add Table Header
    doc.setLineWidth(0.1);
    doc.line(20, 70, 190, 70);
    doc.setFont('helvetica', 'bold');
    doc.text('Description', 20, 80);
    doc.text('Qty', 100, 80);
    doc.text('Price', 130, 80);
    doc.text('Total', 160, 80);
    doc.line(20, 85, 190, 85);

    // Add Items
    doc.setFont('helvetica', 'normal');
    let y = 95;
    invoice.items.forEach((item) => {
        doc.text(item.description, 20, y);
        doc.text(item.quantity.toString(), 100, y);
        doc.text(`$${item.price.toFixed(2)}`, 130, y);
        doc.text(`$${(item.quantity * item.price).toFixed(2)}`, 160, y);
        y += 10;
    });

    // Add Total
    doc.line(20, y, 190, y);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Amount: $${Number(invoice.total).toFixed(2)}`, 140, y);

    // Save PDF
    doc.save(`invoice-${invoice.invoiceNumber}.pdf`);
};
