package com.medmeeasy.clinic.billing.util;

import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;

import com.itextpdf.layout.Document;
import com.itextpdf.layout.borders.Border;
import com.itextpdf.layout.borders.SolidBorder;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.UnitValue;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.HorizontalAlignment;

import com.medmeeasy.clinic.billing.dto.BillingResponse;

import java.io.ByteArrayOutputStream;

public class InvoicePdfGenerator {

    private static final DeviceRgb DARK_BLUE = new DeviceRgb(22, 52, 81);
    private static final DeviceRgb GOLD = new DeviceRgb(212, 175, 55);

    private Cell bold(String t) {
        return new Cell()
                .add(new Paragraph(t).setBold())
                .setBorder(Border.NO_BORDER);
    }

    private Cell noBorder(String t) {
        return new Cell()
                .add(new Paragraph(t))
                .setBorder(Border.NO_BORDER);
    }

    public byte[] generate(BillingResponse invoice) {

        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();

            PdfWriter writer = new PdfWriter(out);
            PdfDocument pdf = new PdfDocument(writer);
            Document doc = new Document(pdf, PageSize.A4);
            doc.setMargins(30, 30, 30, 30);

            // HEADER
            Table header = new Table(1).useAllAvailableWidth();
            header.addCell(new Cell()
                    .add(new Paragraph("MEDMEEASY CLINIC")
                            .setFontSize(24)
                            .setBold()
                            .setFontColor(GOLD))
                    .setBackgroundColor(DARK_BLUE)
                    .setTextAlignment(TextAlignment.CENTER)
                    .setPadding(20)
                    .setBorder(Border.NO_BORDER));
            doc.add(header);

            doc.add(new Paragraph("\n"));

            // TITLE
            doc.add(new Paragraph("INVOICE")
                    .setFontSize(18)
                    .setBold()
                    .setTextAlignment(TextAlignment.CENTER)
                    .setFontColor(DARK_BLUE)
                    .setMarginBottom(15));

            // META DATA
            Table meta = new Table(2).useAllAvailableWidth();
            meta.addCell(bold("Invoice Number"));
            meta.addCell(noBorder(invoice.getInvoiceNumber()));

            meta.addCell(bold("Invoice Date"));
            meta.addCell(noBorder(invoice.getInvoiceDate()));

            meta.addCell(bold("Due Date"));
            meta.addCell(noBorder(invoice.getDueDate()));

            doc.add(meta);
            doc.add(new Paragraph("\n"));

            // PATIENT DETAILS
            Table patientBox = new Table(1).useAllAvailableWidth();
            patientBox.addCell(new Cell()
                    .add(new Paragraph("PATIENT DETAILS")
                            .setBold()
                            .setFontSize(14)
                            .setFontColor(DARK_BLUE))
                    .add(new Paragraph("\nName: " + invoice.getPatientName()))
                    .add(new Paragraph("UUID: " + invoice.getPatientUuid()))
                    .setBorder(new SolidBorder(DARK_BLUE, 1.2f))
                    .setPadding(10));
            doc.add(patientBox);

            doc.add(new Paragraph("\n"));

            // SERVICE TABLE (Single Item)
            float[] widths = {250, 100, 100};
            Table items = new Table(widths).useAllAvailableWidth();

            items.addHeaderCell(headerCell("Service"));
            items.addHeaderCell(headerCell("Amount"));
            items.addHeaderCell(headerCell("Total"));

            items.addCell(bodyCell(invoice.getService()));
            items.addCell(bodyCell("₹" + invoice.getTotalAmount()));
            items.addCell(bodyCell("₹" + invoice.getTotalAmount()));

            doc.add(items);
            doc.add(new Paragraph("\n"));

            // SUMMARY
            Table summary = new Table(2).setWidth(UnitValue.createPercentValue(50));
            summary.setHorizontalAlignment(HorizontalAlignment.RIGHT);

            summary.addCell(summaryLabel("Total Amount"));
            summary.addCell(summaryValue("₹" + invoice.getTotalAmount()));

            summary.addCell(summaryLabel("Amount Paid"));
            summary.addCell(summaryValue("₹" + invoice.getAmountPaid()));

            double balance = invoice.getTotalAmount() - invoice.getAmountPaid();
            summary.addCell(summaryLabel("Balance Due"));
            summary.addCell(summaryValue("₹" + balance));

            doc.add(summary);
            doc.add(new Paragraph("\n"));

            // SIGNATURE
            Table sign = new Table(1).useAllAvailableWidth();
            sign.addCell(new Cell()
                    .add(new Paragraph("\nAuthorized Signature\n\n"))
                    .setBorder(Border.NO_BORDER)
                    .setTextAlignment(TextAlignment.RIGHT));
            doc.add(sign);

            // FOOTER
            doc.add(new Paragraph("\n"));
            doc.add(new Paragraph("MedMeeasy Clinic • 24/7 Support")
                    .setFontSize(10)
                    .setTextAlignment(TextAlignment.CENTER)
                    .setFontColor(ColorConstants.GRAY));

            doc.close();
            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("PDF generation failed", e);
        }
    }

    private Cell headerCell(String t) {
        return new Cell()
                .add(new Paragraph(t).setBold().setFontColor(ColorConstants.WHITE))
                .setBackgroundColor(DARK_BLUE)
                .setTextAlignment(TextAlignment.CENTER)
                .setPadding(8);
    }

    private Cell bodyCell(String t) {
        return new Cell()
                .add(new Paragraph(t))
                .setTextAlignment(TextAlignment.CENTER)
                .setPadding(6);
    }

    private Cell summaryLabel(String t) {
        return new Cell()
                .add(new Paragraph(t).setBold())
                .setBackgroundColor(new DeviceRgb(245, 245, 245))
                .setPadding(8);
    }

    private Cell summaryValue(String t) {
        return new Cell()
                .add(new Paragraph(t))
                .setPadding(8)
                .setTextAlignment(TextAlignment.RIGHT);
    }
}
