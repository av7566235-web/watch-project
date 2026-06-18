import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { renderToBuffer } from "@react-pdf/renderer";
import { Page, Text, View, Document as PdfDocument, StyleSheet } from "@react-pdf/renderer";
import React from "react";

const styles = StyleSheet.create({
  page: { padding: 42, fontSize: 11, color: "#111827" },
  title: { fontSize: 22, marginBottom: 18, fontWeight: 700 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 14, marginBottom: 6, fontWeight: 700 },
  text: { lineHeight: 1.5 }
});

function stringifyContent(content: unknown) {
  return JSON.stringify(content, null, 2);
}

export async function createDocx(title: string, content: unknown) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({ text: title, heading: HeadingLevel.TITLE }),
          new Paragraph({
            children: [new TextRun({ text: stringifyContent(content), break: 1 })]
          })
        ]
      }
    ]
  });
  return Packer.toBuffer(doc);
}

export async function createPdf(title: string, content: unknown) {
  const tree = React.createElement(
    PdfDocument,
    null,
    React.createElement(
      Page,
      { size: "A4", style: styles.page },
      React.createElement(Text, { style: styles.title }, title),
      React.createElement(
        View,
        { style: styles.section },
        React.createElement(Text, { style: styles.sectionTitle }, "Generated Package"),
        React.createElement(Text, { style: styles.text }, stringifyContent(content))
      )
    )
  );

  return renderToBuffer(tree);
}
