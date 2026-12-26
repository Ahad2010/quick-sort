import type { ToolContent } from "./types";
import faviconMaker from "./favicon-maker";
import textDiffChecker from "./text-diff-checker";
import wordToPdf from "./word-to-pdf";
import excelToPdf from "./excel-to-pdf";
import jpgToPng from "./jpg-to-png";
import pngToJpg from "./png-to-jpg";
import jpgToWebp from "./jpg-to-webp";
import webpToJpg from "./webp-to-jpg";
import pngToWebp from "./png-to-webp";
import webpToPng from "./webp-to-png";
import gifToPng from "./gif-to-png";
import avifToJpg from "./avif-to-jpg";
import svgToPng from "./svg-to-png";
import svgToJpg from "./svg-to-jpg";
import bmpToJpg from "./bmp-to-jpg";
import avifToPng from "./avif-to-png";
import avifToWebp from "./avif-to-webp";
import gifToJpg from "./gif-to-jpg";
import imageToIco from "./image-to-ico";
import imageToBase64 from "./image-to-base64";
import base64ToImage from "./base64-to-image";
import convertImageTo300Dpi from "./convert-image-to-300-dpi";
import base64EncoderDecoder from "./base64-encoder-decoder";
import urlEncoderDecoder from "./url-encoder-decoder";
import colorConverter from "./color-converter";
import unitConverter from "./unit-converter";
import timestampConverter from "./timestamp-converter";
import worldClock from "./world-clock";
import imageEditor from "./image-editor";
import caseConverter from "./case-converter";
import imageConverter from "./image-converter";
import qrCodeGenerator from "./qr-code-generator";
import qrCodeReader from "./qr-code-reader";
import fontMaker from "./font-maker";
import jpgToPdf from "./jpg-to-pdf";
import pngToPdf from "./png-to-pdf";
import imageToPdf from "./image-to-pdf";
import textToPdf from "./text-to-pdf";
import markdownToPdf from "./markdown-to-pdf";
import pdfToJpg from "./pdf-to-jpg";
import pdfToPng from "./pdf-to-png";
import pdfToText from "./pdf-to-text";
import pdfToHtml from "./pdf-to-html";
import pdfToMarkdown from "./pdf-to-markdown";
import htmlToPdf from "./html-to-pdf";
import jpgToBmp from "./jpg-to-bmp";
import pngToBmp from "./png-to-bmp";
import heicToJpg from "./heic-to-jpg";
import heicToPng from "./heic-to-png";
import xmlToJson from "./xml-to-json";
import jsonToXml from "./json-to-xml";
import yamlToJson from "./yaml-to-json";
import jsonToYaml from "./json-to-yaml";
import markdownToHtml from "./markdown-to-html";
import txtToHtml from "./txt-to-html";
import htmlToTxt from "./html-to-txt";
import csvToExcel from "./csv-to-excel";
import excelToCsv from "./excel-to-csv";
import excelToJson from "./excel-to-json";
import csvToJson from "./csv-to-json";
import jsonToCsv from "./json-to-csv";
import textToWord from "./text-to-word";
import htmlToImage from "./html-to-image";
import imageToText from "./image-to-text";
import mergePdf from "./merge-pdf";
import splitPdf from "./split-pdf";
import imageCompressor from "./image-compressor";

const CONTENT: Record<string, ToolContent> = {
  "jpg-to-png": jpgToPng,
  "png-to-jpg": pngToJpg,
  "jpg-to-webp": jpgToWebp,
  "webp-to-jpg": webpToJpg,
  "png-to-webp": pngToWebp,
  "webp-to-png": webpToPng,
  "gif-to-png": gifToPng,
  "avif-to-jpg": avifToJpg,
  "svg-to-png": svgToPng,
  "svg-to-jpg": svgToJpg,
  "bmp-to-jpg": bmpToJpg,
  "avif-to-png": avifToPng,
  "avif-to-webp": avifToWebp,
  "gif-to-jpg": gifToJpg,
  "image-to-ico": imageToIco,
  "image-to-base64": imageToBase64,
  "base64-to-image": base64ToImage,
  "convert-image-to-300-dpi": convertImageTo300Dpi,
  "base64-encoder-decoder": base64EncoderDecoder,
  "url-encoder-decoder": urlEncoderDecoder,
  "color-converter": colorConverter,
  "unit-converter": unitConverter,
  "timestamp-converter": timestampConverter,
  "world-clock": worldClock,
  "image-editor": imageEditor,
  "case-converter": caseConverter,
  "image-converter": imageConverter,
  "qr-code-generator": qrCodeGenerator,
  "qr-code-reader": qrCodeReader,
  "font-maker": fontMaker,
  "jpg-to-pdf": jpgToPdf,
  "png-to-pdf": pngToPdf,
  "image-to-pdf": imageToPdf,
  "text-to-pdf": textToPdf,
  "markdown-to-pdf": markdownToPdf,
  "pdf-to-jpg": pdfToJpg,
  "pdf-to-png": pdfToPng,
  "pdf-to-text": pdfToText,
  "pdf-to-html": pdfToHtml,
  "pdf-to-markdown": pdfToMarkdown,
  "html-to-pdf": htmlToPdf,
  "jpg-to-bmp": jpgToBmp,
  "png-to-bmp": pngToBmp,
  "heic-to-jpg": heicToJpg,
  "heic-to-png": heicToPng,
  "xml-to-json": xmlToJson,
  "json-to-xml": jsonToXml,
  "yaml-to-json": yamlToJson,
  "json-to-yaml": jsonToYaml,
  "markdown-to-html": markdownToHtml,
  "txt-to-html": txtToHtml,
  "html-to-txt": htmlToTxt,
  "csv-to-excel": csvToExcel,
  "excel-to-csv": excelToCsv,
  "excel-to-json": excelToJson,
  "csv-to-json": csvToJson,
  "json-to-csv": jsonToCsv,
  "text-to-word": textToWord,
  "html-to-image": htmlToImage,
  "image-to-text": imageToText,
  "merge-pdf": mergePdf,
  "split-pdf": splitPdf,
  "image-compressor": imageCompressor,
  "favicon-maker": faviconMaker,
  "text-diff-checker": textDiffChecker,
  "word-to-pdf": wordToPdf,
  "excel-to-pdf": excelToPdf,
};

export const toolContentBySlug = (slug: string): ToolContent | undefined => CONTENT[slug];
