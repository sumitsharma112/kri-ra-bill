import jsPDF from 'jspdf';

export const generateInvoicePDF = (invoice, client) => {
    const doc = new jsPDF();
    const lineHeight = 7;
    let yPos = 20;

    // --- Header ---
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('INVOICE', 105, yPos, { align: 'center' });
    yPos += 15;

    // --- Top Section: Invoice Details ---
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    // Left Side: Invoice No
    doc.text(`Invoice #: ${invoice.id}`, 15, yPos);

    // Right Side: Dates
    doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 140, yPos);
    if (invoice.dueDate) {
        doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, 140, yPos + lineHeight);
    }
    yPos += lineHeight * 3;

    // --- Address Section (Split Layout) ---
    const leftColX = 15;
    const rightColX = 110;

    // Left: Krira Pharma Details
    doc.setFont(undefined, 'bold');
    doc.text('Krira Pharma', leftColX, yPos);
    yPos += lineHeight;

    doc.setFont(undefined, 'normal');
    doc.setFontSize(9);
    const addressLines = doc.splitTextToSize(
        "Shop no 5, Arya Nagar extension, Milk Plant Rd, near Vita, Sector 64 Corner, Ballabhgarh",
        80
    );
    doc.text(addressLines, leftColX, yPos);

    // Right: Bill To Party Details
    // Reset yPos for right column to match left column start
    let rightYPos = yPos - lineHeight;

    doc.setFont(undefined, 'bold');
    doc.setFontSize(10);
    doc.text('Bill To:', rightColX, rightYPos);
    rightYPos += lineHeight;

    doc.setFont(undefined, 'normal');
    doc.text(client.name, rightColX, rightYPos);
    rightYPos += lineHeight;

    if (client.address) {
        doc.text(client.address, rightColX, rightYPos);
        rightYPos += lineHeight;
    }
    if (client.email) {
        doc.text(client.email, rightColX, rightYPos);
        rightYPos += lineHeight;
    }

    // Move yPos to below the lowest column
    yPos = Math.max(yPos + (addressLines.length * 5), rightYPos) + 10;

    // --- Table Header ---
    const startX = 15;
    const colWidths = {
        desc: 60,
        batch: 30,
        qty: 20,
        price: 25,
        gst: 20,
        total: 25
    };

    // X Positions
    const xDesc = startX;
    const xBatch = xDesc + colWidths.desc;
    const xQty = xBatch + colWidths.batch;
    const xPrice = xQty + colWidths.qty;
    const xGst = xPrice + colWidths.price;
    const xTotal = xGst + colWidths.gst;

    doc.setFillColor(240, 240, 240);
    doc.rect(startX, yPos - 5, 180, 8, 'F');

    doc.setFont(undefined, 'bold');
    doc.setFontSize(9);
    doc.text('Product Name', xDesc, yPos);
    doc.text('Batch No', xBatch, yPos);
    doc.text('Qty', xQty, yPos);
    doc.text('Price', xPrice, yPos);
    doc.text('GST %', xGst, yPos);
    doc.text('Total', xTotal, yPos);

    doc.setFont(undefined, 'normal');
    yPos += lineHeight + 2;

    // --- Table Items ---
    invoice.items.forEach(item => {
        // Calculate item total with GST
        const subtotal = item.quantity * item.price;
        const gstAmount = subtotal * ((item.gstRate || 0) / 100);
        const total = subtotal + gstAmount;

        doc.text(item.description, xDesc, yPos);
        doc.text(item.batchNumber || '-', xBatch, yPos);
        doc.text(String(item.quantity), xQty, yPos);
        doc.text(`₹${Number(item.price).toFixed(2)}`, xPrice, yPos);
        doc.text(`${item.gstRate || 0}%`, xGst, yPos);
        doc.text(`₹${total.toFixed(2)}`, xTotal, yPos);

        yPos += lineHeight;
    });

    yPos += lineHeight;

    // --- Totals ---
    const totalX = 140;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text(`Total: ₹${Number(invoice.total).toFixed(2)}`, totalX, yPos);
    yPos += 40; // Space for signatures

    // --- Signatures ---
    const pageHeight = doc.internal.pageSize.height;
    // Ensure we don't go off page, though usually invoices are short enough. 
    // If yPos is too low, add page? For now assuming single page fit or simple overflow.
    if (yPos > pageHeight - 40) {
        doc.addPage();
        yPos = 40;
    }

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    // Receiver Signature
    doc.line(20, yPos, 80, yPos); // Line
    doc.text("Receiver Signature", 30, yPos + 5);

    // Krira Pharma Signature
    doc.line(130, yPos, 190, yPos); // Line
    doc.text("For Krira Pharma", 145, yPos + 5);

    // Save
    doc.save(`invoice-${invoice.id}.pdf`);
};
