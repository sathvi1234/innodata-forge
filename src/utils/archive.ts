import { PackageFileNode } from '../types/codeforge';

function flattenFiles(nodes: PackageFileNode[]): Array<{ path: string; content: string }> {
  const result: Array<{ path: string; content: string }> = [];
  for (const node of nodes) {
    if (node.type === 'file' && typeof node.content === 'string') {
      result.push({ path: node.path, content: node.content });
    } else if (node.type === 'folder' && node.children) {
      result.push(...flattenFiles(node.children));
    }
  }
  return result;
}

function writeString(buf: Uint8Array, offset: number, str: string, length: number) {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(str);
  for (let i = 0; i < Math.min(bytes.length, length); i++) {
    buf[offset + i] = bytes[i];
  }
}

function writeOctal(buf: Uint8Array, offset: number, value: number, length: number) {
  const octal = value.toString(8).padStart(length - 1, '0');
  writeString(buf, offset, octal, length - 1);
  buf[offset + length - 1] = 0;
}

/**
 * Generates an uncompressed USTAR .tar archive client-side so users can
 * inspect and extract the complete sample Harbor directory structure locally.
 */
export function buildSampleTarArchive(nodes: PackageFileNode[]): Blob {
  const files = flattenFiles(nodes);
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];

  for (const file of files) {
    const contentBytes = encoder.encode(file.content);
    const header = new Uint8Array(512);

    writeString(header, 0, file.path, 100);
    writeOctal(header, 100, 0o644, 8);
    writeOctal(header, 108, 0, 8);
    writeOctal(header, 116, 0, 8);
    writeOctal(header, 124, contentBytes.length, 12);
    writeOctal(header, 136, Math.floor(Date.now() / 1000), 12);

    // Checksum field initially spaces
    for (let i = 148; i < 156; i++) header[i] = 32;
    header[156] = 48; // '0' regular file
    writeString(header, 257, 'ustar', 6);
    writeString(header, 263, '00', 2);

    let checksum = 0;
    for (let i = 0; i < 512; i++) checksum += header[i];
    const chkStr = checksum.toString(8).padStart(6, '0');
    writeString(header, 148, chkStr, 6);
    header[154] = 0;
    header[155] = 32;

    chunks.push(header);
    chunks.push(contentBytes);

    const remainder = contentBytes.length % 512;
    if (remainder !== 0) {
      chunks.push(new Uint8Array(512 - remainder));
    }
  }

  // Two 512-byte zero blocks mark end of archive
  chunks.push(new Uint8Array(1024));

  return new Blob(chunks as BlobPart[], { type: 'application/x-tar' });
}

export function triggerFileDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
